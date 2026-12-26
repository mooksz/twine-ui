import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import type { Route } from 'next';
import { Heading, type HeadingProps } from '@/components/atoms/heading/Heading';
import { IconChip } from '@/components/atoms/icon-chip/IconChip';
import { Link } from '@/components/atoms/link/Link';
import { StepChip } from '@/components/atoms/step-chip/StepChip';
import { Surface, type SurfaceProps } from '@/components/atoms/surface/Surface';
import { Text } from '@/components/atoms/text/Text';
import type { ButtonVariant } from '@/types/button';
import css from './FeatureCard.module.scss';
import { clsx } from 'clsx';
import type { OmitStrict } from '@/types/omit-strict';

type IconFeatureCardProps = {
    icon: LucideIcon;
    step?: never;
};

type StepFeatureCardProps = {
    step: number;
    icon?: never;
};

type ActionFeatureCardProps = {
    href: Route;
    actionLabel: string;
    actionVariant?: Extract<ButtonVariant, 'primary' | 'secondary'>;
    actionIcon?: ReactNode;
};

type NoActionFeatureCardProps = {
    href?: never;
    actionLabel?: never;
    actionVariant?: never;
    actionIcon?: never;
};

type FeatureCardChipProps = IconFeatureCardProps | StepFeatureCardProps;

type FeatureCardActionProps = ActionFeatureCardProps | NoActionFeatureCardProps;

type FeatureCardProps = OmitStrict<Omit<SurfaceProps, 'title'>, 'children' | 'padding'> & {
    title: string;
    headingLevel?: HeadingProps['level'];
    highlight?: string;
    text?: string;
} & FeatureCardChipProps &
    FeatureCardActionProps;

export function FeatureCard(props: Readonly<FeatureCardProps>) {
    const {
        icon,
        step,
        title,
        headingLevel = 3,
        highlight,
        text,
        href,
        actionLabel,
        actionVariant = 'primary',
        actionIcon,
        className,
        ...rest
    } = props;

    return (
        <Surface className={clsx(css['feature-card'], className)} {...rest}>
            {icon ? <IconChip icon={icon} className={css.chip} /> : <StepChip step={step} className={css.chip} />}
            <Heading level={headingLevel} size={5} noMarginBottom>
                {title}
            </Heading>
            {highlight && (
                <Text noMarginBottom className={css.highlight}>
                    {highlight}
                </Text>
            )}
            {text && (
                <Text size="sm" noMarginBottom className={css.text}>
                    {text}
                </Text>
            )}
            {href && (
                <div className={css.action}>
                    <Link href={href} variant={actionVariant} icon={actionIcon}>
                        {actionLabel}
                    </Link>
                </div>
            )}
        </Surface>
    );
}
