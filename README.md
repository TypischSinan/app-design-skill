# App Design Skill

A mobile UI/UX design skill for AI coding agents. Give Codex, Claude Code, or Cursor a real app task and it helps choose the visual hierarchy, build the interaction, and check what happens when something changes.

![App Design Skill by TypischSinan. Two screens from Passage show the Berlin departure board and a train whose platform has changed to 11.](artwork/cover.png)

**[Try the live demo](https://typischsinan.github.io/app-design-skill/)** · [Read the skill](skills/app-design/SKILL.md) · [Deutsch](README.de.md)

## Try a platform change

Imagine walking through Berlin Hbf with six minutes to catch your train. The departure board gives the 08:42 to Hamburg the largest type on the screen. Open it, choose **Simulate platform change**, and the detail view shows **11**, the previous platform **8**, and the departure time. Return to the board and the new platform follows you.

That one interaction explains the design choices. Times line up for scanning. The orange treatment signals a change and the text spells it out. Returning by keyboard brings focus back to the train you opened. Times and services in Passage are simulated. [Open Passage](https://typischsinan.github.io/app-design-skill/)

## Install

From your project directory, use the Agent Skills CLI and choose your coding agent when prompted.

```sh
npx skills add TypischSinan/app-design-skill --skill app-design
```

For a manual install, copy the entire [app-design folder](skills/app-design) into your agent's skills directory. For a project using Codex, the resulting path is `.agents/skills/app-design/SKILL.md`. The installed skill is plain Markdown with optional Codex interface metadata. It runs without an API key or build step. [CLI documentation](https://github.com/vercel-labs/skills)

## Give it a real task

**Build a new app screen**

> Use $app-design to build the mobile observation screen for a park ranger. Keep the photo and field note usable if reception drops during filing.

**Redesign an existing app**

> Use $app-design on our invoice approval queue. A manager needs the oldest overdue invoice, the vendor, and the amount on one screen. Keep our components and existing approval flow.

**Ask for a design critique**

> Use $app-design to review these two screens. Show where the main action gets lost, what the person would struggle to decide, and the smallest change that would help.

## Inside the skill

| When the app needs… | The skill helps decide… |
| --- | --- |
| A recognizable visual identity | Which feature of the work should shape the screen, from a departure time to a waveform. [Composition examples](skills/app-design/references/composition.md) |
| A native or responsive layout | How navigation, touch, focus, large text, and available width affect the flow on iOS, Android, React Native, Expo, Flutter, and the web. [Platform guidance](skills/app-design/references/platforms.md) |
| An honest loading, empty, or error state | What the person can trust, what survives an interruption, and how to recover without losing work. [Recovery patterns](skills/app-design/references/recovery.md) |

## Evidence and design research

- **Run the demo checks.** The browser tests exercise the platform change, direct entry, return focus, unaffected trains, and layouts from 320 to 1280 CSS pixels with enlarged text. [Browser tests](tests/test_passage.py)
- **Try a second product.** A separate field-notes prototype exposed a focus issue after submission. The skill now asks the agent to check what a second Enter can activate. [Trial notes and evaluation briefs](evaluations/briefs.md)
- **Explore the influences.** See how Anthropic, UI UX Pro Max, Taste Skill, Impeccable, and Expo approach design, and which ideas shaped this project. [Comparison with pinned sources](research/design-skills.md)

Created by [TypischSinan](https://github.com/TypischSinan). Released under the [MIT License](LICENSE).
