import type { ComponentProps } from 'react';
import { clsx } from 'clsx';
import { X } from 'lucide-react';
import { dictionary } from '@/dictionary/dictionary';
import type { WithoutStyle } from '@/types/without-style';
import css from './ClearButton.module.scss';

type ClearButtonProps = WithoutStyle<ComponentProps<'button'>>;

export function ClearButton(props: Readonly<ClearButtonProps>) {
    const { 'aria-label': ariaLabel = dictionary('clearButton.label'), className, ...rest } = props;

    return (
        <button type="button" aria-label={ariaLabel} className={clsx(css['clear-button'], className)} {...rest}>
            <X className={css.icon} />
        </button>
    );
}
