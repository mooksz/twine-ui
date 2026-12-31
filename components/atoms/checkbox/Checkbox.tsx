import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import { Field } from '@base-ui/react/field';
import css from './Checkbox.module.scss';
import type { ReactNode } from 'react';
import { CheckboxItem } from '../checkbox-item/CheckboxItem';
import { FormFieldErrors } from '../form-field-errors/FormFieldErrors';
import type { OmitStrict } from '@/types/omit-strict';
import { toErrorList } from '@/utils/to-error-list';
import type { FieldError } from '@/types/field-error';

type CheckboxBaseUIProps = OmitStrict<Omit<BaseCheckbox.Root.Props, 'className'>, 'inputRef' | 'render'> &
    Pick<
        Field.Root.Props,
        'validationMode' | 'validationDebounceTime' | 'invalid' | 'disabled' | 'dirty' | 'touched' | 'actionsRef'
    >;

type CheckboxProps = CheckboxBaseUIProps & {
    label: ReactNode;
    error?: FieldError;
    className?: string;
};

export function Checkbox(props: Readonly<CheckboxProps>) {
    const {
        label,
        error,
        className,
        name,
        validationMode,
        validationDebounceTime,
        invalid,
        disabled,
        dirty,
        touched,
        actionsRef,
        ...rest
    } = props;

    return (
        <Field.Root
            className={css.field}
            name={name}
            validationMode={validationMode}
            validationDebounceTime={validationDebounceTime}
            invalid={!disabled && (invalid || toErrorList(error).length > 0)}
            disabled={disabled}
            dirty={dirty}
            touched={touched}
            actionsRef={actionsRef}
        >
            <CheckboxItem label={label} className={className} {...rest} />

            <FormFieldErrors error={disabled ? undefined : error} />
        </Field.Root>
    );
}
