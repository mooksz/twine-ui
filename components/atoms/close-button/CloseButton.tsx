'use client';

import type { ComponentProps } from 'react';
import css from './CloseButton.module.scss';
import { clsx } from 'clsx';
import { X } from 'lucide-react';
import { useDictionary } from '@/hooks/use-dictionary/use-dictionary';

type CloseButtonProps = ComponentProps<'button'>;

export function CloseButton(props: Readonly<CloseButtonProps>) {
    const { t } = useDictionary();
    const { 'aria-label': ariaLabel = t('closeButton.label'), className, ...rest } = props;

    return (
        <button type="button" aria-label={ariaLabel} className={clsx(css['close-button'], className)} {...rest}>
            <X className={css.icon} />
        </button>
    );
}
