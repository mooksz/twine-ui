import { cloneElement, createElement, type ReactElement, type ReactNode, useState } from 'react';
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
import type { OnErrorChange } from '../date-picker/types/date-picker-props';
import { TimeInput } from '../time-input/TimeInput';
import { clsx } from 'clsx';
import { FormFieldErrors } from '../form-field-errors/FormFieldErrors';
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
    smallDescription?: boolean;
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

// The controls that find an error of their own and report it through onErrorChange.
const CONTROLS_WITH_OWN_ERROR: ReactElement['type'][] = [DatePicker];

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

function getOnErrorChange(control: ReactElement) {
    if (!isObject(control.props) || typeof control.props.onErrorChange !== 'function') return undefined;

    return control.props.onErrorChange as OnErrorChange;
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
        smallDescription = true,
        alignDescription,
        wrapControl = control => control,
        invalid,
        disabled,
        ...rest
    } = props;

    const [controlError, setControlError] = useState<string>();

    isAllowedControl(control);

    const renderWithoutFieldControl = isBaseUIControl(control);
    const errors = [error ?? [], controlError ?? []].flat();

    function onErrorChangeControl(nextError: string | undefined) {
        setControlError(nextError);
        getOnErrorChange(control)?.(nextError);
    }

    const controlWithOnErrorChange = CONTROLS_WITH_OWN_ERROR.includes(control.type)
        ? cloneElement(control as ReactElement<{ onErrorChange?: OnErrorChange }>, {
              onErrorChange: onErrorChangeControl,
          })
        : control;

    return (
        <Field.Root
            invalid={invalid || !!errors.length}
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
                        <FieldDescription className={css.description} small={smallDescription} align={alignDescription}>
                            {description}
                        </FieldDescription>
                    }
                />
            )}

            <div className={css['control-and-errors']}>
                <div className={css.control}>
                    {renderWithoutFieldControl && wrapControl(controlWithOnErrorChange)}
                    {!renderWithoutFieldControl &&
                        wrapControl(
                            <Field.Control
                                render={createElement(control.type)}
                                {...(control.props as Field.Control.Props)}
                            />,
                        )}
                </div>

                <FormFieldErrors error={errors} />
            </div>
        </Field.Root>
    );
}
