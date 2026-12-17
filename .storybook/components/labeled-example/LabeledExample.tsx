import type { ReactNode } from 'react';
import { FormControlWrapper } from '../form-control-wrapper/FormControlWrapper';
import css from './LabeledExample.module.scss';

type LabeledExampleProps = {
    label: string;
    /** Renders the example as wide as a form control. */
    formControl?: boolean;
    children: ReactNode;
};

/** One example in a story, captioned with what it shows (e.g. its state). */
export function LabeledExample(props: Readonly<LabeledExampleProps>) {
    const { label, formControl, children } = props;

    return (
        <figure className={css['labeled-example']} data-story-helper="unwrap">
            {formControl ? <FormControlWrapper>{children}</FormControlWrapper> : children}
            <figcaption className={css.label} data-story-helper="omit">
                {label}
            </figcaption>
        </figure>
    );
}
