import type { ReactNode } from 'react';
import css from './FormControlWrapper.module.scss';

type FormControlWrapperProps = {
    children: ReactNode;
};

/** Renders its content as wide as a form control in a form. */
export function FormControlWrapper(props: Readonly<FormControlWrapperProps>) {
    const { children } = props;

    return (
        <div className={css['form-control-wrapper']} data-story-helper="unwrap">
            {children}
        </div>
    );
}
