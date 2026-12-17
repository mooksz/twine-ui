import { Field } from '@base-ui/react/field';
import type { ReactNode } from 'react';

type InvalidFieldProps = {
    children: ReactNode;
};

/** Shows a control in its invalid state: Base UI only marks a control invalid inside an invalid Field. */
export function InvalidField(props: Readonly<InvalidFieldProps>) {
    const { children } = props;

    return (
        <Field.Root invalid data-story-helper="unwrap">
            {children}
        </Field.Root>
    );
}
