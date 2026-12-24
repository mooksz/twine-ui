# A field only shows the app's own messages

FormField shows a message from three sources, all set by the app or its own components:

- **Its `error` prop**: a message, or an array of them, passed straight to the field (the same value as Form's `errors[name]`), e.g. `errors.email?.message` from React Hook Form's `formState`. It needs no `<Form>` and no `name`, which suits a controlled input or a field outside a form. It stays until the app clears it.
- **Base UI Form's `errors`**: `<Form errors={{ email: '…' }}>` reaches the field whose control registers `name="email"`. Base UI drops it once the visitor edits that field.
- **The control's own error**: a check only the control can make, e.g. a DatePicker whose chosen date is one of its `disabledDays`. The control reports its message to the FormField around it through `ControlErrorContext`, and `undefined` once it's gone or the control unmounts. It calls its own `onErrorChange` with the same message. `FormFieldRootErrors` (`form-field/form-field-root-errors/`) reads the message from the context and shows it with the field's errors. Each control has its own message there, so with two DatePickers in one field, one can't clear the other's. Only FormField renders it, so a Checkbox or group beside the control doesn't show the message too. The message is the control's own dictionary copy, unless the app replaces it with a prop, like a DatePicker's `unavailableDateMessage`.

When a field has several, all show: the `error` prop, its controls' own errors, then Form's errors. The same text shows once.

A failed **native check** (`required`, `type="email"`, `minLength`, …) shows **no message**. Base UI still marks the control invalid (`aria-invalid`, the invalid style), but the explanation has to come from one of the sources above. FormField has no `validate` prop and no per-check messages.

## Why

- **One rule, one message.** With a Zod schema that requires a field, and the control also `required`, showing native messages too would give two "required" messages for one rule, and every such field would have to switch one off.
- **The copy lives in one place.** The schema owns validation and its messages. A second set of messages per native check would drift from it.
- **The browser's message isn't ours.** Base UI's built-in way to show a failed check (a `<Field.Error>` without `match`) shows the browser's `validationMessage`, in the browser's language and wording. FormField never renders one.
- **`validate`'s message can't sit next to the schema's.** Base UI only runs `validate` once the native checks pass (except in `onChange` mode), and its message is a third source of copy. The schema covers what `validate` would do.

## Consequences

- **A native check mirrors a schema rule.** Keep `required`, `type="email"` or `minLength` only where the schema checks the same thing, so its message explains the invalid state. A native check without a schema rule turns the field red with nothing to say why. `type="email"` is still worth it for the mobile keyboard and autofill. The other way round, every field the schema requires gets `required`: FormField reads it to mark the optional fields ([ADR 0002](0002-fields-are-required-by-default.md)).
- FormField and Checkbox read Form's `errors` themselves (`form-field-errors/FormFieldErrors.tsx`, which also renders their `error`), from `@base-ui/react/internals/form-context` and `internals/field-root-context`. Select and DatePicker read their FormField's `disabled` from the latter. A multiple or range DatePicker also provides that context around its `Field.Control`, with a `registerFieldControl` that gives Form's `onFormSubmit` its dates as an array or its range as `{ from, to }` (`use-field-root-with-form-value.ts`). That second provider passes on the parent's context (FormField's, or Base UI's default without one) with only `registerFieldControl` replaced: it adds no field and no state, and only that `Field.Control` reads it. `internals/*` isn't Base UI's documented API, so a Base UI update can rename or reshape it. `FormFieldErrors.spec.tsx`, `FormField.spec.tsx`, `use-field-root-with-form-value.spec.ts` and `DatePicker.spec.tsx`'s `onFormSubmit` specs are what catch that, so check them on every Base UI bump.
- **FormField is a Server Component**, so it keeps no state. A small Client Component inside it, `FormFieldRoot` (`form-field/form-field-root/`), renders `Field.Root`, keeps its controls' own errors and provides `ControlErrorContext`. FormField can't get `'use client'` itself: it compares `control.type` with our components, and in the browser that comparison fails for an element that comes from a Server Component.
- A control's own error marks the field invalid through `Field.Root invalid`, which Base UI's Form also counts on submit: the submit is blocked and focus goes to the control. Outside a FormField a control shows no own error and doesn't block a submit: the app gets it through `onErrorChange` and shows it itself.
- `error` and Form's errors show on a disabled field too, like Base UI's rule that app-set invalidity stays while disabled.
- Form's `WithFieldErrors`, `WithFormErrors`, `WithFieldAndFormError` and `WithFailedNativeCheck` stories show each case.
