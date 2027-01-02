'use client';

import { NumberField } from '@base-ui/react/number-field';
import css from './NumberInput.module.scss';
import type { Ref } from 'react';
import { clsx } from 'clsx';
import { Minus, Plus } from 'lucide-react';
import { useDictionary } from '@/hooks/use-dictionary/use-dictionary';
import { useLocale } from '@/hooks/use-locale/use-locale';
import { splitAriaProps } from '@/utils/split-aria-props';
import type { OmitStrict } from '@/types/omit-strict';

type NumberInputBaseUIProps = OmitStrict<Omit<NumberField.Root.Props, 'ref'>, 'children' | 'inputRef'>;

type NumberInputProps = NumberInputBaseUIProps & {
    ref?: Ref<HTMLInputElement>;
    decrementLabel?: string;
    incrementLabel?: string;
};

export function NumberInput(props: Readonly<NumberInputProps>) {
    const { t } = useDictionary();
    const {
        ref,
        decrementLabel = t('numberInput.decrement'),
        incrementLabel = t('numberInput.increment'),
        ...rest
    } = props;
    const locale = useLocale();
    const { ariaProps, otherProps } = splitAriaProps(rest);

    return (
        <NumberField.Root locale={locale} {...otherProps}>
            <NumberField.Group className={css.group}>
                <NumberField.Decrement className={clsx(css['step-button'], css.decrement)} aria-label={decrementLabel}>
                    <Minus className={css.icon} />
                </NumberField.Decrement>
                <NumberField.Input ref={ref} className={css.input} {...ariaProps} />
                <NumberField.Increment className={clsx(css['step-button'], css.increment)} aria-label={incrementLabel}>
                    <Plus className={css.icon} />
                </NumberField.Increment>
            </NumberField.Group>
        </NumberField.Root>
    );
}
