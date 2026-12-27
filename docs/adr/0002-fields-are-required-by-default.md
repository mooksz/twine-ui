# Fields are required by default, optional ones say so

**Superseded by [ADR 0004](0004-the-app-validates.md).**

Most of a form's fields are required, so a required field doesn't say so. Only an optional field does: FormField adds "(optional)" after its label when its control has no `required`. The marker is in the label's colour and size but in the regular weight: the dictionary's word (`label.optional`) in parentheses that Label adds, and it sits inside the `<label>`, so it's part of the field's accessible name ("Phone number (optional)").

- **`required` is the signal.** Every field the schema requires also gets native `required` ([ADR 0001](0001-field-messages-are-controlled.md)), so FormField reads the marker off its control. It works for every control FormField takes, also through `wrapControl`.
- **`hideOptionalMarker`** leaves the marker out for a field that isn't a question in a form, like a search input, so it doesn't need a `required` it shouldn't have.
- **RadioGroup's `required`** drives its legend's marker, which is part of the group's accessible name. It's also a native check, like a required FormField control's: for radios, `required` means exactly the schema's "pick one". Submitting with nothing picked marks the group invalid without a message ([ADR 0001](0001-field-messages-are-controlled.md)), and the schema's message explains it.
- **A CheckboxGroup gets no marker** and has no `required`. A group of checkboxes can't be required natively: "at least one checked" is the schema's rule, and `required` on every Checkbox would mean "check them all".
- **A lone Checkbox gets no marker**, required or not.

## Turned down

- **A red asterisk on every required field.** With most fields required, the asterisks are on nearly every label, and they only mean something once the form explains them. Red also reads as an error before the visitor has done anything. Marking the few optional fields says the same with less on the page, in words instead of a symbol.
- **An `optional` prop.** A required field already needs `required` for its native check, so a second prop could say the opposite of it. Reading `required` keeps one source.
- **Deriving it from the Zod schema.** FormField is an Atom that doesn't know which form or schema it's in. Reading the schema would tie every field to React Hook Form and Zod, while the schema's required fields already reach the field as `required`.
- **A `required` on CheckboxGroup that only drives the marker.** A `required` that doesn't make the group required, as it does on a control or a RadioGroup, misleads whoever reads the code.
- **A marker on a lone Checkbox.** A required one is consent ("I accept the terms"), and its submit error explains it. An optional one ("Send me the newsletter") already reads as a choice, so a marker adds nothing.

## Consequences

- A field or RadioGroup the schema requires but that lacks `required` shows "(optional)", so a missing `required` shows on the page.
