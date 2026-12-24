import { Separator as BaseSeparator } from '@base-ui/react/separator';
import css from './Separator.module.scss';
import { clsx } from 'clsx';
import type { WithoutStyle } from '@/types/without-style';

type SeparatorProps = WithoutStyle<BaseSeparator.Props> & {
    className?: string;
};

export function Separator(props: Readonly<SeparatorProps>) {
    const { className, ...rest } = props;

    return <BaseSeparator className={clsx(css.separator, className)} {...rest} />;
}
