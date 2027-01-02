'use client';

import { clsx } from 'clsx';
import { Star } from 'lucide-react';
import type { ComponentProps } from 'react';
import { useDictionary } from '@/hooks/use-dictionary/use-dictionary';
import { useLocale } from '@/hooks/use-locale/use-locale';
import css from './Rating.module.scss';

const STARS = [1, 2, 3, 4, 5];

export type RatingProps = ComponentProps<'span'> & {
    value: number;
};

export function Rating(props: Readonly<RatingProps>) {
    const { t } = useDictionary();
    const { value, className, ...rest } = props;
    const locale = useLocale();
    const label = t('rating.label', {
        value: new Intl.NumberFormat(locale).format(value),
        max: STARS.length,
    });

    return (
        <span role="img" aria-label={label} className={clsx(css.rating, className)} {...rest}>
            {STARS.map(star => (
                <Star key={star} aria-hidden className={clsx(css.star, star <= Math.round(value) && css.filled)} />
            ))}
        </span>
    );
}
