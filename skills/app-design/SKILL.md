---
name: app-design
description: Design, implement, or critique mobile and responsive app screens and flows. Use for product UI that looks generic or AI-generated, unclear hierarchy, touch navigation, and states that break an otherwise polished design. Fits iOS, Android, cross-platform, and web apps.
license: MIT
---

# App Design

Start with a moment in someone's day. A passenger looking up a changed platform needs a number they can spot while walking. A sound editor trimming a recording needs a waveform they can manipulate precisely. Those two briefs should produce visibly different screens.

## Find the decision

Inspect the requested surface, its entry and exit, representative data, platform, and any existing tokens or components. For a redesign, walk the existing path first. Identify the thing the person must recognize or decide, the information that earns their trust, and what they do next. Use the user's constraints as given. When a detail is missing, make a reversible assumption unless the choice would materially change the product.

For a critique, return findings tied to visible evidence, user consequence, and a concrete repair. For a build, carry the decisions into working controls and navigation. Keep a focused visual edit inside the requested surface.

## Make the product recognizable

Choose a visual cue from the work itself. A departure board suggests aligned times and platform numerals. An audio editor suggests a time ruler and a movable playhead. Give that cue space and let it organize the screen. Reuse the product's established visual language where one exists.

- Group content by the decision it supports. Use a row when values need to be compared down a column, a sheet for a short contextual choice, and a separate destination when the task needs its own history.
- Set type with real strings in place. Choose what should be readable at a glance, which figures must line up, and where a name may wrap. Give persistent labels and secondary values distinct roles. Use the system text styles when they carry platform behavior such as font scaling.
- Assign color a job. If one hue marks changes, reserve it for changes across related screens. Pair meaning with words or shape. Decide where imagery supplies evidence, such as a cover, location, or inspection photo.
- If the screen feels generic, temporarily remove the cards, shadows, promotional copy, and badges. Rebuild the grouping from the actual data. Restore a surface or expressive detail when you can name what it helps the person recognize.

Use [composition examples](references/composition.md) when choosing a direction or repairing a screen that could belong to any app.

## Follow the action through

Trace entry → decision → consequence → return. Carry the selected object, position, and unfinished work through the parts of that path the request affects. For every primary action, identify what changes onscreen and how the person can tell whether it succeeded.

Pick the interruption most likely to change this particular decision. A failed upload calls for a retained local draft. A stale timetable calls for a last-known time. A first-use library needs a way to add its first item. Implement the relevant state when it is in scope. Label fixture data honestly in a demonstration.

Read [platform behavior](references/platforms.md) for navigation, adaptation, input, and accessibility on the target stack. Read [interruption and recovery](references/recovery.md) when the flow mutates data, depends on a connection, or carries work across screens.

## Check the result in use

Run the requested surface in the available browser, preview, or simulator. Follow its primary path, then repeat it with the chosen interruption. Inspect the narrowest supported layout and a realistic long string or larger text size. On web, reach and activate the main control by keyboard. On native, check the corresponding accessibility action and back behavior where tooling permits.

Use the visible result to fix the highest-impact issue and replay the same task. In the handoff, name the specific action and state you exercised, what you observed, and any checks that still need a device. For a design-only request, walk the supplied frames in sequence and distinguish predicted behavior from observed behavior.
