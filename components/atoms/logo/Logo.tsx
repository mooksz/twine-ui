import { clsx } from 'clsx';
import { WEB_APP } from '@/consts/web-app';
import css from './Logo.module.scss';

type LogoProps = {
    className?: string;
};

export function Logo(props: Readonly<LogoProps>) {
    const { className } = props;

    return <span className={clsx(css.logo, className)}>{WEB_APP.name}</span>;
}
