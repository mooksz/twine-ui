'use client';

import { Form as BaseForm } from '@base-ui/react/form';
import { type ReactNode, useMemo } from 'react';
import { toErrorList } from '@/utils/to-error-list';
import type { FieldError } from '@/types/field-error';

type FormBaseUIProps = Omit<BaseForm.Props, 'errors'>;

type FormProps = FormBaseUIProps & {
    errors?: Record<string, FieldError | undefined>;
    className?: string;
    children: ReactNode;
};

/**
 * `errors` reaches a control through the Base UI `Field.Root` it's in, matched by name.
 * A control outside a `Field.Root` gets no message.
 */
export function Form(props: Readonly<FormProps>) {
    const { errors, ...rest } = props;

    /**
     * An empty string is an error without a text (ADR 0001): React Hook Form gives one for an invalid field whose rule
     * has no message. Base UI sees `''` as no error, but `['']` as one, so every error is passed on as a list.
     * It's memoized because Base UI shows cleared errors again when it gets a new object.
     */
    const errorLists = useMemo(
        () => errors && Object.fromEntries(Object.entries(errors).map(([name, error]) => [name, toErrorList(error)])),
        [errors],
    );

    return <BaseForm errors={errorLists} {...rest} />;
}
