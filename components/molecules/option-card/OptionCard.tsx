import { Field } from '@base-ui/react/field';
import Image, { type ImageProps } from 'next/image';
import type { ReactNode } from 'react';
import { clsx } from 'clsx';
import { Badge } from '@/components/atoms/badge/Badge';
import { Surface } from '@/components/atoms/surface/Surface';
import { OptionCardControl } from './option-card-control/OptionCardControl';
import css from './OptionCard.module.scss';
import type { OptionCardTypeProps } from './types/option-card-type-props';

type OptionCardProps = OptionCardTypeProps & {
    image: Pick<ImageProps, 'src' | 'sizes'>;
    label: ReactNode;
    labelSrOnly?: boolean;
    price?: string;
    className?: string;
};

export function OptionCard(props: Readonly<OptionCardProps>) {
    const { image, label, labelSrOnly, price, disabled, className, ...controlProps } = props;

    return (
        <Field.Item
            className={clsx(css['option-card'], className)}
            disabled={disabled}
            render={<Surface padding="none" />}
        >
            <Field.Label className={css.box}>
                <span className={css['image-frame']}>
                    <Image src={image.src} sizes={image.sizes} alt="" fill className={css.image} />
                </span>
                <span className={css.body}>
                    <span className={css.text}>
                        <span className={clsx(css.label, labelSrOnly && 'sr-only')}>{label}</span>{' '}
                        {price && <Badge className={css.badge}>{price}</Badge>}
                    </span>
                    <OptionCardControl className={css.marker} {...controlProps} />
                </span>
            </Field.Label>
        </Field.Item>
    );
}
