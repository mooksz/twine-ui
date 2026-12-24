import { Form as BaseForm } from '@base-ui/react/form';
import type { ReactNode } from 'react';
import type { WithoutStyle } from '@/types/without-style';

type FormProps = WithoutStyle<BaseForm.Props> & {
    className?: string;
    children: ReactNode;
};

/**
 * `errors` reaches a control through the Base UI `Field.Root` it's in, matched by name.
 * A control outside a `Field.Root` gets no message.
 */
export function Form(props: Readonly<FormProps>) {
    return <BaseForm {...props} />;
}
