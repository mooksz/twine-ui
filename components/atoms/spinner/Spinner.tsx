import type { ComponentProps } from 'react';
import css from './Spinner.module.scss';
import { clsx } from 'clsx';
import { LoaderCircle } from 'lucide-react';
import type { OmitStrict } from '@/types/omit-strict';

type SpinnerProps = OmitStrict<ComponentProps<'svg'>, 'aria-hidden' | 'children'> & {
    /** `font-size` is as big as the text around it, `md` fits a part of a page, `lg` a full page. A className can set any other size. */
    size?: 'font-size' | 'md' | 'lg';
};

/** Hidden from screen readers: the place that uses it says what is loading. */
export function Spinner(props: Readonly<SpinnerProps>) {
    const { size = 'font-size', className, ...rest } = props;

    return <LoaderCircle className={clsx(css.spinner, css[size], className)} aria-hidden="true" {...rest} />;
}
