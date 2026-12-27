import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import { Field } from '@base-ui/react/field';
import Image, { type ImageProps } from 'next/image';
import type { ReactNode } from 'react';
import { clsx } from 'clsx';
import { Badge } from '@/components/atoms/badge/Badge';
import { CheckboxMarker } from '@/components/atoms/checkbox-marker/CheckboxMarker';
import { Surface } from '@/components/atoms/surface/Surface';
import css from './OptionCard.module.scss';
import type { OmitStrict } from '@/types/omit-strict';

type OptionCardBaseUIProps = OmitStrict<Omit<BaseCheckbox.Root.Props, 'className'>, 'inputRef' | 'render' | 'children'>;

type OptionCardProps = OptionCardBaseUIProps & {
    image: Pick<ImageProps, 'src' | 'sizes'>;
    label: ReactNode;
    labelSrOnly?: boolean;
    price?: string;
    className?: string;
};

export function OptionCard(props: Readonly<OptionCardProps>) {
    const { image, label, labelSrOnly, price, disabled, className, ...rest } = props;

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
                    <BaseCheckbox.Root className={css.marker} render={<CheckboxMarker />} {...rest} />
                </span>
            </Field.Label>
        </Field.Item>
    );
}
