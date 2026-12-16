import css from './Chevron.module.scss';
import { clsx } from 'clsx';
import { Triangle } from 'lucide-react';

type ChevronProps = {
    orientation?: 'up' | 'down' | 'left' | 'right';
    className?: string;
};

export function Chevron(props: Readonly<ChevronProps>) {
    const { orientation = 'down', className } = props;

    return (
        <Triangle
            className={clsx(css.chevron, className)}
            data-orientation={orientation}
            preserveAspectRatio="none"
            aria-hidden="true"
        />
    );
}
