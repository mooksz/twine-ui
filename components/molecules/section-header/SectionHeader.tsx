import { clsx } from 'clsx';
import { ArrowRight } from 'lucide-react';
import type { Route } from 'next';
import type { ComponentProps, ReactNode } from 'react';
import { Badge } from '@/components/atoms/badge/Badge';
import { Heading, type HeadingProps } from '@/components/atoms/heading/Heading';
import { Link } from '@/components/atoms/link/Link';
import { Text } from '@/components/atoms/text/Text';
import type { ButtonVariant } from '@/types/button';
import type { WithoutStyle } from '@/types/without-style';
import css from './SectionHeader.module.scss';

type ActionSectionHeaderProps = {
    href: Route;
    actionLabel: string;
    actionVariant?: Extract<ButtonVariant, 'link' | 'primary' | 'secondary' | 'tertiary'>;
    actionIcon?: ReactNode;
    actionIconPosition?: 'start' | 'end';
};

type NoActionSectionHeaderProps = {
    href?: never;
    actionLabel?: never;
    actionVariant?: never;
    actionIcon?: never;
    actionIconPosition?: never;
};

type SectionHeaderActionProps = ActionSectionHeaderProps | NoActionSectionHeaderProps;

type SectionHeaderProps = Omit<WithoutStyle<ComponentProps<'div'>>, 'title' | 'children'> & {
    title: ReactNode;
    headingLevel: HeadingProps['level'];
    headingId?: string;
    badge?: ReactNode;
    intro?: ReactNode;
} & SectionHeaderActionProps;

export function SectionHeader(props: Readonly<SectionHeaderProps>) {
    const {
        title,
        headingLevel,
        headingId,
        badge,
        intro,
        href,
        actionLabel,
        actionVariant = 'link',
        actionIcon = <ArrowRight />,
        actionIconPosition = 'end',
        className,
        ...rest
    } = props;

    return (
        <div className={clsx(css['section-header'], className)} {...rest}>
            <div>
                {badge && <Badge className={css.badge}>{badge}</Badge>}
                <Heading level={headingLevel} id={headingId} noMarginBottom={!intro}>
                    {title}
                </Heading>
                {intro && (
                    <Text size={headingLevel === 1 ? 'lg' : 'md'} muted className={css.intro}>
                        {intro}
                    </Text>
                )}
            </div>
            {href && (
                <Link
                    href={href}
                    variant={actionVariant}
                    icon={actionIcon}
                    iconPosition={actionIconPosition}
                    className={css.action}
                >
                    {actionLabel}
                </Link>
            )}
        </div>
    );
}
