import type { ComponentProps } from 'react';
import { clsx } from 'clsx';
import type { WithoutStyle } from '@/types/without-style';
import css from './FormFieldRow.module.scss';

type FormFieldRowProps = WithoutStyle<ComponentProps<'div'>>;

/** A 12-column grid of FormFieldColumns whose labels and controls line up. */
export function FormFieldRow(props: Readonly<FormFieldRowProps>) {
    const { className, ...rest } = props;

    return <div className={clsx(css['form-field-row'], className)} {...rest} />;
}
