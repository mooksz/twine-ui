import type { ComponentProps } from 'react';
import css from './RadioMarker.module.scss';
import { clsx } from 'clsx';
import type { OmitStrict } from '@/types/omit-strict';

export type RadioMarkerProps = OmitStrict<ComponentProps<'span'>, 'children'>;

export function RadioMarker(props: Readonly<RadioMarkerProps>) {
    const { className, ...rest } = props;

    return (
        <span className={clsx(css.marker, className)} {...rest}>
            <span className={css.dot} />
        </span>
    );
}
