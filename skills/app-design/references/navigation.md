# Navigation and app bars

Write down the places the person can return to, the objects they open within each place, and the verbs they perform there. In a music app, Library and Downloads are destinations. An album is a detail. Download is an action on that album. That distinction determines which labels belong in the bar.

## Choose the shell

| Context | Arrangement | Visual and behavioral decisions |
| --- | --- | --- |
| iPhone with several frequently revisited peer destinations | System tab bar for peers, a navigation stack inside each peer, a navigation bar for the current title and tools | Use short labels and one family of symbols with comparable optical weight. Use the system selection treatment. Preserve each tab's path and scroll position when people switch away. A focused one-task app can use a single stack. |
| iPad or resizable iOS app | Let the supported system tab, sidebar, or split-view presentation follow available space | Keep destination names and object identity stable. Use the extra pane to expose the selected item's details. Keep page tools near the pane they operate on. |
| Compact Android app | Material navigation bar for a small set of peer destinations, top app bar for title and contextual actions | Make the active item recognizable by its indicator and label. Keep selection readable at large font sizes. A floating action button can own one frequent creation action when it has room above content and navigation. |
| Wider Android window | Consider a navigation rail or permanent drawer, with an optional list/detail pane | Check height and posture as well as width. A shallow landscape window can still need compact navigation. Retain the selected destination, object, and any draft when changing layouts. |
| Browser-based product | Links to durable destinations in a top bar or side navigation. Keep contextual tools inside the page or workspace | A few short peer labels may fit across the top. A deep working set often benefits from a sidebar with section labels. Preserve URLs, direct entry, Back, Forward, focus, and opening links in new tabs. Give the current link a visible marker and programmatic current state. |
| Narrow browser viewport | Keep useful destinations visible if they fit. Collapse a larger hierarchy into a labeled disclosure or drawer | Let a bottom bar serve frequent mobile-web destinations if that suits the product. Check browser chrome, safe-area insets, the software keyboard, and scroll-to-focused-field behavior. |

## Place competing controls

Study the same print edition in three shells. Look at which edge owns global navigation, where the current destination is marked, and how the object gains room as the viewport expands. The frames are illustrative design studies. [Full-size visual](../assets/navigation-study.png) · [Offline HTML source](../assets/navigation-study.html)

- **Global destination or local view.** Library and Calendar can have separate histories. Week and Month can change one calendar in place. A local segmented control or tab strip belongs next to the content it changes. On web, page links use navigation semantics. An in-place tab panel uses the tab pattern and its keyboard behavior.
- **Back, Up, and Close.** A detail reached from a list should return to the same row. A directly opened detail needs a meaningful route to its parent when the platform offers Up. Close belongs to a transient task and must resolve unsaved edits. Follow the system's Back behavior for history.
- **Navigation bar or toolbar.** Keep Back at the leading edge and frequently used record actions within reach. Move infrequent actions into an overflow menu with text labels. When multiple selection begins, a contextual toolbar can show the count and batch actions in the space previously used for page tools.
- **Badges and active state.** Anchor a count to the relevant destination. Reserve it for something a person can act on. Use active shape, fill, weight, or an indicator that remains legible in grayscale. Check labels at the largest supported text size before switching to icon-only navigation.
- **Sticky controls.** Budget space for the bar, inset, and any persistent player or composer as one stack. Scroll to the final row, open the keyboard, and reach its trailing control. Let the host system own insets and bar materials where available.
- **Breadcrumbs, steps, and pagination.** A breadcrumb locates an object in a hierarchy, a step indicator locates a person in a task, and pagination moves within one result set. Place each next to the hierarchy, task, or results it describes. In a narrow layout, preserve the immediate parent or current step when the full trail grows too long.

## Walk one path

Open a record several rows down in Library, switch to another destination, and return. Check the record, list position, active label, and unread or favorite state. Resize with the record open. In a browser, paste the record URL into a fresh tab and use Back after a normal in-app visit. In a native build, test the system Back action or gesture and accessibility navigation on the available device.

[Apple tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars) · [Apple toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars) · [Android adaptive navigation](https://developer.android.com/develop/ui/compose/layouts/adaptive/build-adaptive-navigation) · [W3C disclosure navigation](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/) · [W3C tab panels](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/)
