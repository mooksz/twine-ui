import { createElement, type ReactElement, type ReactNode } from 'react';
import css from './FormField.module.scss';
import { Label } from '../label/Label';
import { FieldDescription } from '../field-description/FieldDescription';
import { Field } from '@base-ui/react/field';
import { Select } from '../select/Select';
import { Textarea } from '../textarea/Textarea';
import { Input } from '../input/Input';
import { EmailInput } from '../email-input/EmailInput';
import { NumberInput } from '../number-input/NumberInput';
import { PhoneInput } from '../phone-input/PhoneInput';
import { SearchInput } from '../search-input/SearchInput';
import { Checkbox } from '../checkbox/Checkbox';
import { DatePicker } from '../date-picker/DatePicker';
import { TimeInput } from '../time-input/TimeInput';
import { clsx } from 'clsx';
import { FormFieldRoot } from './form-field-root/FormFieldRoot';
import { FormFieldRootErrors } from './form-field-root-errors/FormFieldRootErrors';
import { isObject } from '@/utils/is-object';

type FormFieldBaseUIProps = Pick<
    Field.Root.Props,
    'validationMode' | 'validationDebounceTime' | 'invalid' | 'disabled' | 'dirty' | 'touched' | 'actionsRef'
>;

type FormFieldProps = FormFieldBaseUIProps & {
    label: ReactNode;
    labelSrOnly?: boolean;
    hideOptionalMarker?: boolean;
    control: ReactElement;
    wrapControl?: (control: ReactElement) => ReactElement;
    // One field's message or messages: the same value as Form's errors[name].
    error?: string | string[];
    description?: ReactNode;
    alignDescription?: 'start' | 'center' | 'end';
    className?: string;
};

/**
 * Base UI's Input, Select and NumberField already are Field controls (EmailInput,
 * SearchInput and PhoneInput are Inputs, Textarea is Base UI's Input rendered as
 * a textarea, TimeInput is a Select, DatePicker renders a Field.Control): they
 * register with Field.Root themselves, so they're rendered as they are. Wrapping
 * them in Field.Control would register them twice.
 */
const BASE_UI_CONTROLS: ReactElement['type'][] = [
    Input,
    EmailInput,
    SearchInput,
    PhoneInput,
    Textarea,
    Select,
    NumberInput,
    DatePicker,
    TimeInput,
];

/**
 * The native elements need Field.Control to get their id and aria links. It gets the element's own props, so it
 * combines them with the field's, like it does for Input.
 */
const FIELD_CONTROL_WRAPPED_CONTROLS: ReactElement['type'][] = ['input', 'textarea', 'select'];

function isAllowedControl(control: ReactElement) {
    if (control.type === Checkbox)
        throw new Error('A Checkbox renders its own field and label, so render it without FormField.');

    const isAllowed = [...BASE_UI_CONTROLS, ...FIELD_CONTROL_WRAPPED_CONTROLS].includes(control.type);

    if (!isAllowed)
        throw new Error(
            'The control prop only supports Select, Input, EmailInput, SearchInput, PhoneInput, DatePicker, TimeInput, Textarea, NumberInput or their native equivalents. If you need to wrap the control use the wrapControl property.',
        );
}

function isBaseUIControl(control: ReactElement) {
    return BASE_UI_CONTROLS.includes(control.type);
}

function isRequired(control: ReactElement) {
    return isObject(control.props) && control.props.required === true;
}

function isDisabled(control: ReactElement) {
    return isObject(control.props) && control.props.disabled === true;
}

function isReadOnly(control: ReactElement) {
    return isObject(control.props) && control.props.readOnly === true;
}

export function FormField(props: Readonly<FormFieldProps>) {
    const {
        className,
        control,
        label,
        labelSrOnly,
        hideOptionalMarker,
        error,
        description,
        alignDescription,
        wrapControl = control => control,
        invalid,
        disabled,
        ...rest
    } = props;

    isAllowedControl(control);

    const renderWithoutFieldControl = isBaseUIControl(control);
    const hasError = [error ?? []].flat().length > 0;

    return (
        <FormFieldRoot
            invalid={invalid || hasError}
            disabled={disabled || isDisabled(control)}
            className={clsx(css['form-field'], className)}
            {...rest}
        >
            <Field.Label
                render={
                    <Label
                        className={clsx(css.label, labelSrOnly && 'sr-only')}
                        required={isRequired(control)}
                        hideOptionalMarker={hideOptionalMarker}
                        readOnly={isReadOnly(control)}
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
                    {renderWithoutFieldControl && wrapControl(control)}
                    {!renderWithoutFieldControl &&
                        wrapControl(
                            <Field.Control
                                render={createElement(control.type)}
                                {...(control.props as Field.Control.Props)}
                            />,
                        )}
                </div>

                <FormFieldRootErrors error={error} />
            </div>
        </FormFieldRoot>
    );
}
