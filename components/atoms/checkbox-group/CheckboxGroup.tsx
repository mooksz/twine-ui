'use client';

import { CheckboxGroup as BaseCheckboxGroup } from '@base-ui/react/checkbox-group';
import { Field } from '@base-ui/react/field';
import { Fieldset } from '@base-ui/react/fieldset';
import css from './CheckboxGroup.module.scss';
import type { ReactNode, Ref } from 'react';
import { clsx } from 'clsx';
import { CheckboxItem } from '../checkbox-item/CheckboxItem';
import { FieldDescription } from '../field-description/FieldDescription';
import { FormFieldErrors } from '../form-field-errors/FormFieldErrors';
import { Label } from '../label/Label';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import { toErrorList } from '@/utils/to-error-list';
import type { FieldError } from '@/types/field-error';

type CheckboxGroupOption = {
    value: string;
    label: ReactNode;
    disabled?: boolean;
};

type CheckboxGroupBaseUIProps = Pick<BaseCheckboxGroup.Props, 'value' | 'defaultValue' | 'onValueChange'> &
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

type CheckboxGroupProps = CheckboxGroupBaseUIProps & {
    // The first enabled option.
    ref?: Ref<HTMLElement>;
    legend: ReactNode;
    readOnly?: boolean;
    description?: ReactNode;
    options: CheckboxGroupOption[];
    error?: FieldError;
    orientation?: 'vertical' | 'horizontal';
};

export function CheckboxGroup(props: Readonly<CheckboxGroupProps>) {
    const {
        ref,
        legend,
        readOnly,
        description,
        options,
        error,
        orientation = 'vertical',
        className,
        value,
        defaultValue,
        onValueChange,
        invalid,
        disabled,
        ...rest
    } = props;
    const firstEnabledOption = options.find(option => !option.disabled);

    return (
        <Field.Root
            invalid={!disabled && (invalid || toErrorList(error).length > 0)}
            disabled={disabled}
            className={state => clsx(css['checkbox-group'], resolveStateClassName({ className, state }))}
            {...rest}
        >
            <Fieldset.Root
                className={css.group}
                disabled={disabled}
                render={<BaseCheckboxGroup value={value} defaultValue={defaultValue} onValueChange={onValueChange} />}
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
                            <CheckboxItem
                                key={option.value}
                                ref={option === firstEnabledOption ? ref : undefined}
                                label={option.label}
                                value={option.value}
                                disabled={option.disabled}
                                readOnly={readOnly}
                            />
                        ))}
                    </div>

                    <FormFieldErrors error={disabled ? undefined : error} />
                </div>
            </Fieldset.Root>
        </Field.Root>
    );
}
