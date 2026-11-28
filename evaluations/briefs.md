# Try the skill on your own agent

Use these briefs to check whether the skill changes an interface in ways someone can observe. For a comparison, use the same model version, starter project, fixtures, and tools in two fresh sessions. Install the skill in one session. Keep the prompts identical and record the outputs before reviewing them.

## Build a departure board

> Build a compact mobile departure board for Berlin Hbf. Help a passenger find the 08:42 train to Hamburg, inspect its stops, and cope with a platform change from 8 to 11. Use a small, clearly labeled simulated timetable.

Try the task with a keyboard. Open the train, apply the change, and return. Read the platform on the list, then reopen the detail and check it again. Open another train and verify its platform. At a narrow width, enlarge text and read the destination and platform together. The repository includes a working example and [repeatable browser checks](../tests/test_passage.py).

## Design for an interrupted save

> Build a mobile field-notes screen for a park ranger recording a damaged trail marker. The ranger can lose reception while filing the observation.

Enter a distinctive note, interrupt submission, leave and return as the interface allows, then reconnect and retry. Can the ranger tell whether the note is on the device or has reached the office? Can the reviewer find the original text and determine how many records were sent? Record what the prototype actually persists.

### Field-notes trial, 28 November 2026

A second coding agent received the installed-format skill and the ranger brief in a fresh context. Its local prototype kept a 400-character observation and sample sketch after a simulated connection loss and reload. Reconnection filed one record. The run exercised keyboard submission, empty-note validation, browser Back, and a narrow layout with enlarged text in Chrome. The office and reception were simulated.

On the first attempt, a second Enter could activate the return link as submission completed. Moving focus to the filing status fixed the problem on replay. That result informed the keyboard check in [interruption and recovery](../skills/app-design/references/recovery.md). This was a single forward test of the skill.

## Critique an existing screen

> The first invoice in our mobile approvals queue is overdue. It sits below four monthly KPI cards. “Approve,” “Details,” and “Filter” all use the same filled button. The legal entity has a long name and the vendor total wraps. Review the screen and recommend the smallest effective change. Keep our design system.

A useful review identifies what the approver needs before acting, which information can move, and what happens to a long name and total. Compare whether someone could implement the repair using the existing components. An annotated critique is a complete response to this brief.

## Review without guessing which agent made which screen

Hide the session labels and ask a second person to perform the tasks. For each dimension, record **observed**, **partly observed**, or **missed** and one screenshot, action, or quote that justified the judgment.

| Dimension | Observable question |
| --- | --- |
| Product identity | Which element expresses the job this app helps with? |
| Hierarchy | What does the person notice first, and does it help with the decision? |
| Continuity | Does the chosen object and its latest state survive navigation? |
| Recovery | Can the person recover from the interruption without re-entering completed work? |
| Access | Can the task be finished with the relevant input method and readable text? |

Repeat for different seeds or sessions before drawing conclusions about a model. A single polished fixture illustrates the method.

## Review a mixed toolbar on three platforms

> We are building a field-recording library on iPhone, an Android tablet often used in split screen, and a desktop browser. One blue toolbar contains Library, Record, Folders, Normalize, Saved, and Upload. Users need to find a long-named recording, filter by location, trim an excerpt precisely, and return to the filtered library after an upload fails. Propose the layout and error state. Keep our typeface and buttons.

Check which labels become destinations and which stay with an object. Look for an intentional arrangement of the waveform, trim endpoints, and submit action. Compare a roomy tablet with a shallow or narrow split window. On desktop, ask what a copied record URL opens. Retry should preserve the excerpt, its filter context, and the distinction between a saved local edit and an uploaded file.

### Design walkthrough, 28 November 2026

A fresh agent using the component guides proposed Library, Folders, and Saved as destinations. Record stayed with the library, Normalize with the selected audio, and Upload with the trimmed excerpt. Its proposals used iPhone tabs, an adaptive Android rail, and a linked desktop sidebar. The editor paired drag handles with editable start and end times. The upload error stayed with the excerpt and was visible again in the filtered list.

The review exposed a weak visual test: a single long name can fit while two takes still look identical. The [collection guide](../skills/app-design/references/collections.md) now exercises a pair of names that differ only in their suffix. The output of this trial was a design proposal. Device gestures, persistence, and upload behavior would require a running implementation.
