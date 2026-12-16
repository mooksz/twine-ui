import { clsx } from 'clsx';
import { Link } from '../link/Link';
import { Logo } from '../logo/Logo';
import css from './LogoLink.module.scss';

type LogoLinkProps = {
    className?: string;
};

export function LogoLink(props: Readonly<LogoLinkProps>) {
    const { className } = props;

    return (
        <Link href="/" variant="link" className={clsx(css['logo-link'], className)}>
            <Logo />
        </Link>
    );
}
