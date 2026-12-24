import type { ComponentProps } from 'react';
import css from './CloseButton.module.scss';
import { clsx } from 'clsx';
import { X } from 'lucide-react';
import { dictionary } from '@/dictionary/dictionary';
import type { WithoutStyle } from '@/types/without-style';

type CloseButtonProps = WithoutStyle<ComponentProps<'button'>>;

export function CloseButton(props: Readonly<CloseButtonProps>) {
    const { 'aria-label': ariaLabel = dictionary('closeButton.label'), className, ...rest } = props;

    return (
        <button type="button" aria-label={ariaLabel} className={clsx(css['close-button'], className)} {...rest}>
            <X className={css.icon} />
        </button>
    );
}
