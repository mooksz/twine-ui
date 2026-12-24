import type { useRender } from '@base-ui/react/use-render';
import type { Route } from 'next';
import Image, { type ImageProps } from 'next/image';
import type { ReactNode, Ref } from 'react';
import { clsx } from 'clsx';
import { Badge } from '@/components/atoms/badge/Badge';
import { Heading, type HeadingProps } from '@/components/atoms/heading/Heading';
import { Link } from '@/components/atoms/link/Link';
import { Surface } from '@/components/atoms/surface/Surface';
import { Text } from '@/components/atoms/text/Text';
import type { ButtonVariant } from '@/types/button';
import type { WithoutStyle } from '@/types/without-style';
import css from './Card.module.scss';

const ONE_TO_FOUR_ACROSS_SIZES = '(min-width: 1200px) 25vw, (min-width: 992px) 33vw, (min-width: 768px) 50vw, 100vw';

type CardImageProps = Omit<WithoutStyle<ImageProps>, 'fill' | 'width' | 'height'> & {
    shape?: 'square' | 'landscape' | 'portrait';
};

type ActionCardProps = {
    href: Route;
    actionLabel: string;
    actionVariant?: Extract<ButtonVariant, 'primary' | 'secondary'>;
    actionIcon?: ReactNode;
};

type NoActionCardProps = {
    href?: never;
    actionLabel?: never;
    actionVariant?: never;
    actionIcon?: never;
};

type CardActionProps = ActionCardProps | NoActionCardProps;

export type CardProps = Omit<WithoutStyle<useRender.ComponentProps<'article'>>, 'title'> & {
    title: string;
    headingLevel: HeadingProps['level'];
    image?: CardImageProps;
    description?: string;
    badge?: string;
    children?: ReactNode;
} & CardActionProps;

export function Card(props: Readonly<CardProps>) {
    const {
        title,
        headingLevel,
        image,
        description,
        badge,
        children,
        href,
        actionLabel,
        actionVariant = 'primary',
        actionIcon,
        render = <article />,
        ref,
        className,
        ...rest
    } = props;
    const { src, alt = '', shape = 'square', className: imageClassName, ...imageRest } = image ?? {};

    return (
        <Surface
            render={render}
            /*
             * Card's ref is for an <article>. Surface only takes a <div> ref, because it
             * renders a <div> by default and its type doesn't change with render.
             */
            ref={ref as Ref<HTMLDivElement>}
            padding="none"
            className={clsx(css.card, className)}
            {...rest}
        >
            {src && (
                <div className={clsx(css['image-frame'], css[`image-frame-${shape}`])}>
                    <Image
                        sizes={ONE_TO_FOUR_ACROSS_SIZES}
                        src={src}
                        alt={alt}
                        fill
                        className={clsx(css.image, imageClassName)}
                        {...imageRest}
                    />
                </div>
            )}
            <div className={css.body}>
                <div>
                    <Heading level={headingLevel} size={4} noMarginBottom={!description}>
                        {title}
                    </Heading>
                    {description && (
                        <Text size="sm" muted>
                            {description}
                        </Text>
                    )}
                </div>
                {badge && <Badge>{badge}</Badge>}
                {children && <div>{children}</div>}
                {href && (
                    <Link href={href} variant={actionVariant} icon={actionIcon} className={css.action}>
                        {actionLabel}
                    </Link>
                )}
            </div>
        </Surface>
    );
}
