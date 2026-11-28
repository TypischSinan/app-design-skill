# Interruption and recovery

Follow one object through the transition. Use the user's actual data model to decide what can be promised. A prototype can model the transition locally if it says so.

| Point of interruption | What the person needs to see | What to preserve | Exercise it |
| --- | --- | --- | --- |
| Opening a collection for the first time | What belongs here and the first relevant action | Any filter or context that brought them here | Visit with zero records. Check that a filtered-empty view offers to clear its filter. |
| Refresh fails with older data present | Last known content, its age, and a way to try again | Selection and scroll position | Deliver old data, then fail the refresh. Verify that the list remains usable. |
| Save fails after editing | Whether the draft is local, unsaved, or queued, according to actual storage behavior | Text, attachments, and focus near recovery | Interrupt the save, retry once, and check the resulting record count. |
| Two taps or a delayed acknowledgement | One in-progress operation attached to the intended object | Stable identity across retry | Submit twice and follow the result. Count successful writes where the backend is available. |
| A value changes while the object is open | The replacement value, what it replaces, and its consequence | The same object on detail, list, and return | Change one value and revisit the list. Compare both displays. |
| Permission is declined | The feature that is unavailable and a feasible alternative | All work the person can still do | Deny once and return to the task. Check that the app does not ask again immediately. |

Use a status announcement for asynchronous changes that would otherwise pass unnoticed. Keep a validation message associated with its field. Restore focus to the invoking control after a temporary surface closes. For important errors, leave the recovery action available long enough to use.

When submitting removes the focused button, choose a stable focus destination such as the result heading or filing status. Try pressing Enter twice while the response is arriving. Verify that focus remains meaningful and that the second keypress cannot activate an unrelated action.

Write the actual result in a test note. “Retry left one observation with its photo intact” tells the next person more than a row of green checkmarks.
