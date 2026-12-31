# The app validates, and a field shows no required or optional marker

Replaces [ADR 0002](0002-fields-are-required-by-default.md), where every required field got `required` and a field without it showed "(optional)".

- **The app validates and gives the messages**, in `onSubmit` or with a `useForm` resolver (React Hook Form). Its fields don't use `required` or another native check.
- **The library shows no marker.** An app that wants one adds it itself, for instance in the `label`, which takes any React node.
- **Native validation is a choice per form**: put `required` or another native check on its fields. The browser's message then shows under the field. With `noValidate={false}` on the Form, the browser shows its own popup instead.

## Why

`required` did two things: it left out the "(optional)" marker, and it was a native check. Our Form runs the native checks before `onSubmit` and `onFormSubmit`, and stops at a failed one. So an empty required field blocked the submit before the app's validation could run, and turned red without a message. It now shows the browser's message ([ADR 0001](0001-field-messages-are-controlled.md)), but still comes before the app's validation.

## Turned down

- **Keeping the marker behind its own prop.** Which fields to mark, and how, differs per app, and the `label` already takes whatever the app wants to show.

## Consequences

- A native check in a form the app validates blocks the submit before the app's validation runs, so a form uses one or the other.
- A CheckboxGroup, or an OptionCardGroup with checkboxes, has no `required`: natively, "at least one checked" can't be required, so the app checks it.
- `EmailInput` is a text input with the email keyboard and autofill, because `type="email"` is a native check. Its `nativeValidation` prop makes it a `type="email"` again, for a form with native validation.
- A Textarea's `maxLength` is the native check, which stops the typing. Its `characterLimit` only sets the count, for a text the app checks.
- A NumberInput's `min` and `max` are native checks too. A value outside them blocks the submit, with the browser's message.
