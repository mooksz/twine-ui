'use client';

import type { ComponentProps } from 'react';
import { clsx } from 'clsx';
import { X } from 'lucide-react';
import { useDictionary } from '@/hooks/use-dictionary/use-dictionary';
import css from './ClearButton.module.scss';

type ClearButtonProps = ComponentProps<'button'>;

export function ClearButton(props: Readonly<ClearButtonProps>) {
    const { t } = useDictionary();
    const { 'aria-label': ariaLabel = t('clearButton.label'), className, ...rest } = props;

    return (
        <button type="button" aria-label={ariaLabel} className={clsx(css['clear-button'], className)} {...rest}>
            <X className={css.icon} />
        </button>
    );
}
