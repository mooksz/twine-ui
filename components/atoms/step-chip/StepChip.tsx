import type { ComponentProps } from 'react';
import css from './StepChip.module.scss';
import { clsx } from 'clsx';
import type { WithoutStyle } from '@/types/without-style';

export type StepChipProps = Omit<WithoutStyle<ComponentProps<'div'>>, 'children'> & {
    step: number;
};

export function StepChip(props: Readonly<StepChipProps>) {
    const { step, className, ...rest } = props;

    return (
        <div className={clsx(css['step-chip'], className)} {...rest}>
            {step}
        </div>
    );
}
