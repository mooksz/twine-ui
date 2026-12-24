'use client';

import { Toggle as BaseToggle } from '@base-ui/react/toggle';
import css from './Pill.module.scss';
import type { ReactNode } from 'react';
import { clsx } from 'clsx';
import { Check } from 'lucide-react';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import type { WithoutStyle } from '@/types/without-style';

type PillBaseUIProps = Omit<WithoutStyle<BaseToggle.Props>, 'children' | 'render'>;

type PillProps = PillBaseUIProps & {
    children: ReactNode;
};

export function Pill(props: Readonly<PillProps>) {
    const { children, className, ...rest } = props;

    return (
        <BaseToggle className={state => clsx(css.pill, resolveStateClassName({ className, state }))} {...rest}>
            <Check className={css['check-icon']} />
            {children}
        </BaseToggle>
    );
}
