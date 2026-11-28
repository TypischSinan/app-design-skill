# Five GitHub design skills and what we learned

We looked at how each project changes a coding agent's decisions. The first four have large audiences. Expo adds a platform-specific comparison for teams shipping native apps. Stars are counts for the **whole repository**, captured from GitHub's API on 28 November 2026. The source links pin the versions reviewed.

| Project | Stars | License reviewed | Mechanism | Decision for App Design Skill |
| --- | ---: | --- | --- | --- |
| [Anthropic frontend-design](https://github.com/anthropics/skills/blob/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/frontend-design/SKILL.md) | 201,707 | Apache-2.0 for this skill | Connects composition and typography to the subject. Explains how visual defaults can obscure a product's identity. | Start with an object the person actually uses. In Passage, aligned departure times determine the composition. |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/11ca2b3bdd555649f278ee348c32a9302b24dcf1/.claude/skills/ui-ux-pro-max/SKILL.md) | 155,379 | MIT | Queries local design data and prioritizes concerns across stacks. Its catalog connects a product brief to a design system. | Route the agent to a short reference for its particular decision. The installed skill needs only a Markdown reader. |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/SKILL.md) | 122,483 | MIT | Couples art direction and reference assets with browser checks at multiple viewport sizes. | Carry visual verification through an action. Check whether the replacement platform is still visible after returning to the timetable. |
| [Impeccable](https://github.com/pbakaus/impeccable/blob/2fc5e1459efbbf06d92c7306517c286bf12490cf/.agents/skills/impeccable/SKILL.md) | 118,283 | Apache-2.0 | Loads project context and targeted playbooks for building, critiquing, and refining an interface. | Separate critique from implementation. Tie each finding to a visible symptom, the affected decision, and a repair someone can test. |
| [Expo native UI](https://github.com/expo/skills/blob/8f2b6c0c65533e695243aa401eaa1cb6f1fe86c2/plugins/expo/skills/expo-native-ui/SKILL.md) | 4,251 | MIT | Routes specialist work to Expo controls, navigation, and animation guidance, with native platform conventions. | Keep back behavior, touch targets, text scaling, and state announcements specific to the target platform. |

## Where this project spends its effort

A beautifully styled departure card can still send someone to the wrong platform. Our worked example follows one change across the detail view, the departure board, and the return path. The evidence is a playable fixture and interaction tests anyone can rerun.

The references use product decisions as their index. A reader increasing type size, a dispatcher comparing overdue jobs, and a ranger saving a draft offline need different answers about composition and recovery. This makes the skill small enough to install without a palette database, a build step, or an external service.

The instructions, demo, and artwork in this repository were written for this project. The public sources above informed the design approach. The comparison documents design choices and audience size. Measuring a quality advantage would require repeated, blinded comparisons on the same tasks.
