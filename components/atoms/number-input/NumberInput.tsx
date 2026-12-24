import { NumberField } from '@base-ui/react/number-field';
import css from './NumberInput.module.scss';
import { clsx } from 'clsx';
import { Minus, Plus } from 'lucide-react';
import { dictionary } from '@/dictionary/dictionary';
import { splitAriaProps } from '@/utils/split-aria-props';
import type { WithoutStyle } from '@/types/without-style';

type NumberInputBaseUIProps = Omit<WithoutStyle<NumberField.Root.Props>, 'children'>;

type NumberInputProps = NumberInputBaseUIProps & {
    decrementLabel?: string;
    incrementLabel?: string;
};

export function NumberInput(props: Readonly<NumberInputProps>) {
    const {
        decrementLabel = dictionary('numberInput.decrement'),
        incrementLabel = dictionary('numberInput.increment'),
        ...rest
    } = props;
    const { ariaProps, otherProps } = splitAriaProps(rest);

    return (
        <NumberField.Root {...otherProps}>
            <NumberField.Group className={css.group}>
                <NumberField.Decrement className={clsx(css['step-button'], css.decrement)} aria-label={decrementLabel}>
                    <Minus className={css.icon} />
                </NumberField.Decrement>
                <NumberField.Input className={css.input} {...ariaProps} />
                <NumberField.Increment className={clsx(css['step-button'], css.increment)} aria-label={incrementLabel}>
                    <Plus className={css.icon} />
                </NumberField.Increment>
            </NumberField.Group>
        </NumberField.Root>
    );
}
