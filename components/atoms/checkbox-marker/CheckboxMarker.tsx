import type { ComponentProps } from 'react';
import css from './CheckboxMarker.module.scss';
import { clsx } from 'clsx';
import { Check, Minus } from 'lucide-react';
import type { WithoutStyle } from '@/types/without-style';

export type CheckboxMarkerProps = Omit<WithoutStyle<ComponentProps<'span'>>, 'children'> & {
    size?: 'sm' | 'md';
};

export function CheckboxMarker(props: Readonly<CheckboxMarkerProps>) {
    const { size = 'md', className, ...rest } = props;

    return (
        <span className={clsx(css.marker, css[`size-${size}`], className)} {...rest}>
            <Check className={css['check-icon']} />
            <Minus className={css['dash-icon']} />
        </span>
    );
}
