"""Run with python tests/test_passage.py after installing Playwright and Chromium."""

import os
import threading
import unittest
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


class PassageTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        docs = Path(__file__).resolve().parents[1] / "docs"
        cls.server = ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietHandler, directory=docs))
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()
        cls.addClassCleanup(cls.server.server_close)
        cls.addClassCleanup(cls.server.shutdown)
        cls.runtime = sync_playwright().start()
        cls.addClassCleanup(cls.runtime.stop)
        cls.browser = cls.runtime.chromium.launch(channel=os.getenv("PLAYWRIGHT_CHANNEL"))
        cls.addClassCleanup(cls.browser.close)
        cls.url = f"http://127.0.0.1:{cls.server.server_port}/"

    def setUp(self):
        self.page = self.browser.new_page(viewport={"width": 390, "height": 844})
        self.addCleanup(self.page.close)
        self.page.goto(self.url)

    def test_change_and_return(self):
        first_train = self.page.get_by_role("link", name="Next departure", exact=False)
        self.page.keyboard.press("Tab")
        expect(first_train).to_be_focused()
        self.page.keyboard.press("Enter")
        expect(self.page.get_by_role("heading", level=1)).to_be_focused()
        self.page.get_by_role("button", name="Simulate platform change").click()
        expect(self.page.get_by_text("Previously 8", exact=True)).to_be_visible()
        expect(self.page.get_by_label("Platform 11", exact=True)).to_be_visible()
        self.page.go_back()
        expect(first_train).to_be_focused()
        expect(first_train).to_contain_text("Platform changed to 11")
        first_train.click()
        self.page.get_by_role("button", name="Restore original platform").click()
        expect(self.page.get_by_label("Platform 8", exact=True)).to_be_visible()
        self.page.get_by_role("link", name="← Departures").click()
        expect(first_train).to_contain_text("Platform 8")

    def test_direct_entry_and_other_services(self):
        self.page.goto(self.url + "#ice-503")
        expect(self.page.get_by_role("heading", level=1)).to_contain_text("Leipzig Hbf")
        expect(self.page.get_by_role("button", name="Simulate platform change")).to_have_count(0)
        self.page.get_by_role("link", name="← Departures").click()
        expect(self.page.get_by_role("heading", level=1)).to_contain_text("Berlin Hbf")
        self.page.get_by_role("button", name="Simulate platform change").click()
        for name, platform in [("Leipzig Hbf", "6"), ("Dresden Hbf", "3"), ("Stralsund Hbf", "12")]:
            link = self.page.get_by_role("link", name=name, exact=False)
            link.click()
            expect(self.page.get_by_label("Platform " + platform, exact=True)).to_be_visible()
            self.page.get_by_role("link", name="← Departures").click()
            expect(link).to_be_focused()

    def test_layout_with_scaled_text(self):
        for width in (320, 390, 768, 1280):
            self.page.set_viewport_size({"width": width, "height": 844})
            for route in ("", "#re-3112"):
                self.page.goto(self.url + route)
                self.page.add_style_tag(content=":root { font-size: 200% }")
                self.assertLessEqual(self.page.evaluate("document.documentElement.scrollWidth"), width)
                for control in self.page.locator("a, button").all():
                    if control.is_visible():
                        box = control.bounding_box()
                        self.assertGreaterEqual(box["x"], 0)
                        self.assertLessEqual(box["x"] + box["width"], width + 1)


if __name__ == "__main__":
    unittest.main()
