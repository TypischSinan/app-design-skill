# App Design Skill

A mobile UI/UX design skill for AI coding agents. Give Codex, Claude Code, or Cursor a real app task and it helps choose the visual hierarchy, build the interaction, and check what happens when something changes.

![Two iPhone mockups running Passage. The first shows the glass roof of Berlin Hauptbahnhof above the 08:42 departure. The second shows the change to platform 11 for Hamburg.](artwork/cover.png)

**[Try the live demo](https://typischsinan.github.io/app-design-skill/)** · [Read the skill](skills/app-design/SKILL.md)

## Try a platform change

Imagine walking through Berlin Hbf with six minutes to catch your train. The departure board gives the 08:42 to Hamburg the largest type on the screen. Open it, choose **Simulate platform change**, and the detail view shows **11**, the previous platform **8**, and the departure time. Return to the board and the new platform follows you.

Times line up for scanning. A warm accent and the words “Platform changed” draw attention to the new number. Returning by keyboard brings focus back to the train you opened. Times and services in Passage are simulated. [Open Passage](https://typischsinan.github.io/app-design-skill/)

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

Start with the screen's main decision, then open the component guide you need. The navigation study follows the same print edition across an iPhone tab bar, an Android tablet rail, and a desktop browser sidebar. [View the full-size study](skills/app-design/assets/navigation-study.png)

<picture>
  <source media="(max-width: 600px)" srcset="skills/app-design/assets/navigation-study-mobile.png">
  <img src="skills/app-design/assets/navigation-study.png" alt="Hokusai’s Great Wave in Imprint. Collection is a bottom tab on iPhone, a rail item beside the print list on Android, and a sidebar link beside the full print on desktop.">
</picture>

The study uses Katsushika Hokusai's *The Great Wave off Kanagawa*. [Public-domain reproduction on Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Great_Wave_off_Kanagawa2.jpg)

| When the app needs… | The skill helps decide… |
| --- | --- |
| A recognizable visual identity | Which feature of the work should shape the screen, from a departure time to a waveform. [Composition examples](skills/app-design/references/composition.md) |
| Platform-appropriate navigation | Which destinations belong in tabs, a rail, a drawer, or browser links. Where Back, search, selection, and page tools belong. [Navigation and app bars](skills/app-design/references/navigation.md) · [Platform guidance](skills/app-design/references/platforms.md) |
| A collection people can scan | How to align rows, crop a gallery, adapt a table, and carry selection across list/detail layouts. [Collections and reading surfaces](skills/app-design/references/collections.md) |
| Forms and controls that fit the task | How to choose, group, and style actions, search, filters, pickers, text inputs, and attachments. [Actions and inputs](skills/app-design/references/controls.md) |
| Feedback at the right level | When to use inline feedback, a menu, sheet, dialog, banner, progress indicator, or undo action. [Layers and feedback](skills/app-design/references/layers.md) · [Recovery patterns](skills/app-design/references/recovery.md) |
| A product-specific workspace | How a player, map, calendar, editor, checkout, chart, or conversation should shape its own screen. [Specialized surfaces](skills/app-design/references/specialized.md) |

## Evidence and design research

- **Run the demo checks.** The browser tests exercise the platform change, direct entry, return focus, unaffected trains, and layouts from 320 to 1280 CSS pixels with enlarged text. [Browser tests](tests/test_passage.py)
- **Try a second product.** A separate field-notes prototype exposed a focus issue after submission. The skill now asks the agent to check what a second Enter can activate. [Trial notes and evaluation briefs](evaluations/briefs.md)
- **Explore the influences.** See how Anthropic, UI UX Pro Max, Taste Skill, Impeccable, and Expo approach design, and which ideas shaped this project. [Comparison with pinned sources](research/design-skills.md)

Created by [TypischSinan](https://github.com/TypischSinan). The skill and demo code are available under the [MIT License](LICENSE).

The station photograph is by Emile Donzel, resized and cropped in the demo and cover. [Original photograph](https://commons.wikimedia.org/wiki/File:Berlin_hauptbahnhof_inside.jpg) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Instrument Serif is distributed under the [SIL Open Font License](docs/fonts/OFL.txt).
