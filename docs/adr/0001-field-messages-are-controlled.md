# A field shows the app's messages, and the browser's for a failed native check

FormField shows a message from three sources set by the app or its own components, and from the browser for a failed native check:

- **Its `error` prop**: a message, or an array of them, passed straight to the field (the same value as Form's `errors[name]`), e.g. `errors.email?.message` from React Hook Form's `formState`. It needs no `<Form>` and no `name`, which suits a controlled input or a field outside a form. It stays until the app clears it.
- **Base UI Form's `errors`**: `<Form errors={{ email: '…' }}>` reaches the field whose control registers `name="email"`. Base UI drops it once the visitor edits that field.
- **The control's own error**: a check only the control can make, e.g. a DatePicker whose chosen date is one of its `disabledDays`. The control reports its message to the FormField around it through `ControlErrorContext`, and `undefined` once it's gone or the control unmounts. It calls its own `onErrorChange` with the same message. `FormFieldRootErrors` (`form-field/form-field-root-errors/`) reads the message from the context and shows it with the field's errors. Each control has its own message there, so with two DatePickers in one field, one can't clear the other's. Only FormField renders it, so a Checkbox or group beside the control doesn't show the message too. The message is the control's own dictionary copy, unless the app replaces it with a prop, like a DatePicker's `messages`.
- **The browser**: in our Form, a failed **native check** (`required`, `type="email"`, `minLength`, …) shows the browser's `validationMessage`, in the browser's language and wording. With `noValidate={false}`, or in a native `<form>`, the browser shows its own popup on submit instead ([ADR 0004](0004-the-app-validates.md)).

When a field has several, all show: the `error` prop, its controls' own errors, then Form's errors, or the browser's message if Form has none for the field. The same text shows once.

**An empty text is an error too, one without a message.** `''` and `['']` mark the field invalid and show nothing. `undefined`, `null` and `[]` are no error. This goes for the `error` prop and for our Form's `errors`.

FormField has no `validate` prop and no per-check messages, so the app can't replace the browser's message. An app that wants its own words validates itself, without native checks.

## Why

- **A blocked submit says why.** Our Form stops at a failed native check. Without the browser's message the field only turned red, with nothing to explain it.
- **The copy lives in one place.** The app's validation owns its messages. A second set of messages per native check would drift from it.
- **React Hook Form gives an empty text for an invalid field.** A rule without a message, like `required: true`, gives `message: ''`, and a valid field gives `undefined`. If `''` was no error, the submit would be blocked while no field turns red.
- **Only Base UI's documented API.** A `<Field.Error>` shows Form's errors and the browser's message together, and doesn't say which one it is. Showing only Form's errors means reading them from `@base-ui/react/internals/*`, which any Base UI update can change.
- **`validate`'s message can't sit next to the schema's.** Base UI only runs `validate` once the native checks pass (except in `onChange` mode), and its message is a third source of copy. The schema covers what `validate` would do.

## Consequences

- **The app's fields don't use native checks**, unless the form chooses native validation ([ADR 0004](0004-the-app-validates.md)). A failed one blocks the submit before the app's validation runs, and shows the browser's message, also next to the app's own `error`.
- `FormFieldErrors` (`form-field-errors/FormFieldErrors.tsx`) shows them all in one `<Field.Error>`: the `error` it gets, then what Base UI passes as `children`. Several Form errors for one field come as Base UI's own `<ul>`, so it takes the texts out and shows each in an `ErrorMessage`. Base UI doesn't document that list: `FormFieldErrors.spec.tsx` catches it if it changes.
- **Our Form passes every error on as a list**, because Base UI's Form sees `''` as no error, but `['']` as one.
- **FormField is a Server Component**, so it keeps no state. A small Client Component inside it, `FormFieldRoot` (`form-field/form-field-root/`), renders `Field.Root`, keeps its controls' own errors and provides `ControlErrorContext`.
- A control's own error marks the field invalid through `Field.Root invalid`, which Base UI's Form also counts on submit: the submit is blocked and focus goes to the control. Outside a FormField a control shows no own error and doesn't block a submit: the app gets it through `onErrorChange` and shows it itself.
- **A disabled field shows no error** and isn't marked invalid, whatever the source: its value is ignored, so it can't be wrong. Its error shows again once it's enabled.
- Form's `WithFieldErrors`, `WithFormErrors`, `WithFieldAndFormError`, `WithAppValidation` and `WithNativeValidation` stories show each case.
