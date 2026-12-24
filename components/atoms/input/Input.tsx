'use client';

import { Input as BaseInput } from '@base-ui/react/input';
import css from './Input.module.scss';
import type { ReactElement } from 'react';
import { clsx } from 'clsx';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import type { WithoutStyle } from '@/types/without-style';

type InputProps = WithoutStyle<BaseInput.Props> & {
    wrapperClassName?: string;
    icon?: ReactElement;
    alignIcon?: 'start' | 'end';
};

export function Input(props: Readonly<InputProps>) {
    const { className, wrapperClassName, icon, alignIcon = 'start', ...rest } = props;

    return (
        <div className={clsx(css['wrapper'], wrapperClassName)}>
            <BaseInput
                className={state =>
                    clsx(
                        css.input,
                        icon && css['with-icon'],
                        icon && css[`with-icon-${alignIcon}`],
                        resolveStateClassName({ className, state }),
                    )
                }
                {...rest}
            />

            {icon && (
                <div className={clsx(css.icon, css[alignIcon])} aria-hidden="true">
                    {icon}
                </div>
            )}
        </div>
    );
}
