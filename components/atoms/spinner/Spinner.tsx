import css from './Spinner.module.scss';
import { clsx } from 'clsx';
import { LoaderCircle } from 'lucide-react';

type SpinnerProps = {
    /** `sm` is as big as the text around it, `md` fits a part of a page, `lg` a full page. A className can set any other size. */
    size?: 'sm' | 'md' | 'lg';
    className?: string;
};

/** Hidden from screen readers: the place that uses it says what is loading. */
export function Spinner(props: Readonly<SpinnerProps>) {
    const { size = 'sm', className } = props;

    return <LoaderCircle className={clsx(css.spinner, css[size], className)} aria-hidden="true" />;
}
