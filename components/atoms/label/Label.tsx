import type { ComponentProps, ReactNode } from 'react';
import css from './Label.module.scss';
import { clsx } from 'clsx';

type FieldsetLabelProps = ComponentProps<'div'> & {
    asFieldsetLabel: true;
};

type FormLabelProps = ComponentProps<'label'> & {
    asFieldsetLabel?: false;
};

type LabelElementProps = FieldsetLabelProps | FormLabelProps;

type LabelProps = {
    children: ReactNode;
    readOnly?: boolean;
} & LabelElementProps;

export function Label(props: Readonly<LabelProps>) {
    if (props.asFieldsetLabel) {
        const { children, readOnly, asFieldsetLabel, className, ...rest } = props;

        return (
            <div className={clsx(css.label, readOnly && css['read-only'], className)} {...rest}>
                {children}
            </div>
        );
    }

    const { children, readOnly, asFieldsetLabel, className, ...rest } = props;

    return (
        <label className={clsx(css.label, readOnly && css['read-only'], className)} {...rest}>
            {children}
        </label>
    );
}
