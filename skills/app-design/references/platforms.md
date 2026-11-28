# Platform behavior

Start with the controls and navigation already used in the project. Choose the target below. Check the installed framework version before introducing a platform API. For choosing among stacks, tabs, rails, drawers, and URL navigation, use [navigation and app bars](navigation.md).

## One intent, different presentations

| Intent | iPhone and iPad | Android | Responsive browser |
| --- | --- | --- | --- |
| Choose filters for the current collection | A few choices fit a menu. A sheet can hold several related controls. A roomy iPad can anchor a popover to the invoking button. | Use visible chips for frequent filters. A larger set can open in a modal sheet or sit beside the list when space permits. | Keep frequently compared facets beside wide results. In a narrow view use a disclosure or modal with a labeled trigger showing the applied count. |
| Act on several selected records | Enter selection mode with a count and shared record actions. Keep canceling selection and deleting records visually distinct. | A contextual top app bar can temporarily own the count and batch actions. System Back can exit selection. | A table can keep checkboxes in one column with a toolbar immediately above it. Keep the focus order intelligible as the toolbar appears. |
| Edit a date | Use the application's system date control in the locale and text size the person chose. An inline calendar helps when neighboring availability affects the choice. | Choose between a calendar and text entry according to whether the person explores dates or already knows the exact one. | A labeled native date input fits many forms. A reservation calendar also needs availability, keyboard movement, and a written range summary. |
| Open occasional record actions | Use a contextual menu or toolbar menu on the record. An iPad popover can remain associated with its invoking control. | A menu anchored to the row's overflow button keeps the affected item visible. | A named menu button can sit at the trailing row edge. Ensure it is discoverable on touch as well as pointer hover. |

## iOS and SwiftUI

Use a navigation stack for drilling into an object. A sheet fits a short, dismissible task. Tabs fit peer destinations with their own histories. Keep platform back gestures and safe-area insets available. Let Dynamic Type change wrapping and stack layouts vertically when long names and trailing values collide. In a preview or on a device, enlarge text, open a sheet, and reach its final action with the software keyboard up. Apple recommends touch targets of at least 44 × 44 points. [Apple UI design tips](https://developer.apple.com/design/tips/) · [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/accessibility)

## Android and Jetpack Compose

Use Material components already present in the app and keep system back behavior consistent with the visible destination. Adapt to the available window width. A larger window may support a list beside its detail while a compact window uses two destinations. Preserve selection when resizing. Prefer a 48 × 48 dp or larger touch target, including the area around a small icon. Check font scale, keyboard insets, and how TalkBack names a row containing several controls. [Android accessibility](https://developer.android.com/guide/topics/ui/accessibility/apps) · [Adaptive layouts](https://developer.android.com/develop/ui/compose/layouts/adaptive)

When using an adaptive navigation scaffold, check its default behavior in a short landscape window or tabletop posture. Width alone can select a rail that leaves too little vertical space for its items. [Android adaptive navigation](https://developer.android.com/develop/ui/compose/layouts/adaptive/build-adaptive-navigation)

## React Native, Expo, and Flutter

Share the meaning of a route or action across platforms. Use the app's existing navigator or router for presentation, back gestures, and focus restoration. Check accessibility labels on a real composite row. Decorative children can turn a single station name into several useless focus stops. When a quantity has a visual gesture, expose an alternate action, such as increment and decrement, through the platform accessibility API. Test the platform actually available and record which one it was. [React Native accessibility](https://reactnative.dev/docs/accessibility) · [Flutter accessibility](https://docs.flutter.dev/ui/accessibility)

## Responsive web apps

Give each destination a usable URL where the app supports direct entry. Preserve browser Back. Prefer native links and buttons and keep a visible focus indicator. When a compact layout hides one pane, keep the selected item and a clear route back. Exercise keyboard input, touch-sized controls, 200% text enlargement, and 320 CSS pixels of available width where relevant.

WCAG 2.2 AA sets a 24 × 24 CSS pixel minimum target size with specified exceptions, including spacing. Comfortable touch controls can exceed that minimum. For most text, check 4.5:1 contrast against the actual surface, or 3:1 for qualifying large text. Check active, disabled, selected, and error treatments in context. [W3C target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) · [W3C contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
