'use client';

import { Field } from '@base-ui/react/field';
import { Fieldset } from '@base-ui/react/fieldset';
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group';
import css from './RadioGroup.module.scss';
import type { ReactNode, Ref } from 'react';
import { clsx } from 'clsx';
import { FieldDescription } from '../field-description/FieldDescription';
import { FormFieldErrors } from '../form-field-errors/FormFieldErrors';
import { Radio } from './radio/Radio';
import { Label } from '../label/Label';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import { toErrorList } from '@/utils/to-error-list';
import type { FieldError } from '@/types/field-error';

type RadioGroupOption = {
    value: string;
    label: ReactNode;
    disabled?: boolean;
};

type RadioGroupBaseUIProps = Pick<
    BaseRadioGroup.Props<string>,
    'value' | 'defaultValue' | 'onValueChange' | 'readOnly'
> &
    Pick<
        Field.Root.Props,
        | 'name'
        | 'validationMode'
        | 'validationDebounceTime'
        | 'invalid'
        | 'disabled'
        | 'dirty'
        | 'touched'
        | 'actionsRef'
        | 'className'
    >;

type RadioGroupProps = RadioGroupBaseUIProps & {
    // The chosen option, or the first enabled one.
    ref?: Ref<HTMLInputElement>;
    legend: ReactNode;
    required?: boolean;
    description?: ReactNode;
    options: RadioGroupOption[];
    error?: FieldError;
    orientation?: 'vertical' | 'horizontal';
};

export function RadioGroup(props: Readonly<RadioGroupProps>) {
    const {
        ref,
        legend,
        required,
        description,
        options,
        error,
        orientation = 'vertical',
        className,
        value,
        defaultValue,
        onValueChange,
        readOnly,
        invalid,
        disabled,
        ...rest
    } = props;

    return (
        <Field.Root
            invalid={!disabled && (invalid || toErrorList(error).length > 0)}
            disabled={disabled}
            className={state => clsx(css['radio-group'], resolveStateClassName({ className, state }))}
            {...rest}
        >
            <Fieldset.Root
                className={css.group}
                disabled={disabled}
                render={
                    <BaseRadioGroup
                        value={value}
                        defaultValue={defaultValue}
                        onValueChange={onValueChange}
                        required={required}
                        readOnly={readOnly}
                        inputRef={ref}
                    />
                }
            >
                <Fieldset.Legend
                    render={
                        <Label asFieldsetLabel className={css.legend} readOnly={readOnly}>
                            {legend}
                        </Label>
                    }
                />

                {description && (
                    <Field.Description
                        render={<FieldDescription className={css.description}>{description}</FieldDescription>}
                    />
                )}

                <div className={css['options-and-errors']}>
                    <div className={clsx(css.options, css[orientation])}>
                        {options.map(option => (
                            <Radio
                                key={option.value}
                                label={option.label}
                                value={option.value}
                                disabled={option.disabled}
                            />
                        ))}
                    </div>

                    <FormFieldErrors error={disabled ? undefined : error} />
                </div>
            </Fieldset.Root>
        </Field.Root>
    );
}
