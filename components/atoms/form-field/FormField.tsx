import { createElement, type ReactElement, type ReactNode } from 'react';
import css from './FormField.module.scss';
import { Label } from '../label/Label';
import { FieldDescription } from '../field-description/FieldDescription';
import { Field } from '@base-ui/react/field';
import { clsx } from 'clsx';
import { FormFieldRoot } from './form-field-root/FormFieldRoot';
import { FormFieldRootErrors } from './form-field-root-errors/FormFieldRootErrors';

type FormFieldBaseUIProps = Pick<
    Field.Root.Props,
    'validationMode' | 'validationDebounceTime' | 'invalid' | 'disabled' | 'dirty' | 'touched' | 'actionsRef'
>;

type FormFieldProps = FormFieldBaseUIProps & {
    label: ReactNode;
    labelSrOnly?: boolean;
    /**
     * One of our controls (Input, Select, DatePicker, …), a native `<input>`, `<textarea>` or `<select>`, or your own
     * component. Your own has to render one of our controls or a Base UI `Field.Control`: that links it to the label,
     * the description and the errors. Not a Checkbox, CheckboxGroup, RadioGroup or OptionCardGroup: they're a field of
     * their own.
     */
    control: ReactElement;
    wrapControl?: (control: ReactElement) => ReactElement;
    // One field's message or messages: the same value as Form's errors[name].
    error?: string | string[] | null;
    description?: ReactNode;
    alignDescription?: 'start' | 'center' | 'end';
    className?: string;
};

// A control from a Server Component can still be loading, and has no props until then.
type ControlProps = { disabled?: boolean; readOnly?: boolean } | undefined;

export function FormField(props: Readonly<FormFieldProps>) {
    const {
        className,
        control,
        label,
        labelSrOnly,
        error,
        description,
        alignDescription,
        wrapControl = control => control,
        invalid,
        disabled,
        ...rest
    } = props;

    /**
     * A native element, like `<input>`, knows nothing about the field. Field.Control links it to the label, the
     * description and the errors. Our own controls already do that themselves, so they're rendered as they are.
     */
    const needsFieldControl = typeof control.type === 'string';
    const hasError = [error ?? []].flat().length > 0;
    const controlProps = control.props as ControlProps;
    const isFieldDisabled = disabled || controlProps?.disabled === true;

    return (
        <FormFieldRoot
            invalid={invalid || hasError}
            disabled={isFieldDisabled}
            className={clsx(css['form-field'], className)}
            {...rest}
        >
            <Field.Label
                render={
                    <Label
                        className={clsx(css.label, labelSrOnly && 'sr-only')}
                        readOnly={controlProps?.readOnly === true}
                    >
                        {label}
                    </Label>
                }
            />

            {description && (
                <Field.Description
                    render={
                        <FieldDescription className={css.description} align={alignDescription}>
                            {description}
                        </FieldDescription>
                    }
                />
            )}

            <div className={css['control-and-errors']}>
                <div className={css.control}>
                    {!needsFieldControl && wrapControl(control)}
                    {needsFieldControl &&
                        wrapControl(
                            <Field.Control
                                render={createElement(control.type)}
                                {...(control.props as Field.Control.Props)}
                            />,
                        )}
                </div>

                <FormFieldRootErrors error={isFieldDisabled ? undefined : error} />
            </div>
        </FormFieldRoot>
    );
}
