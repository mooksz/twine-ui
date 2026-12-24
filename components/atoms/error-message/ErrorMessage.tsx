import type { ComponentProps, ReactNode } from 'react';
import css from './ErrorMessage.module.scss';
import { clsx } from 'clsx';
import { CircleAlert } from 'lucide-react';
import type { WithoutStyle } from '@/types/without-style';

export type ErrorMessageProps = WithoutStyle<ComponentProps<'p'>> & {
    children: ReactNode;
};

// The icon is decorative (Lucide sets aria-hidden), so a field is only described by the message.
export function ErrorMessage(props: Readonly<ErrorMessageProps>) {
    const { children, className, ...rest } = props;

    return (
        <p className={clsx(css['error-message'], className)} {...rest}>
            <CircleAlert className={css.icon} />
            {children}
        </p>
    );
}
