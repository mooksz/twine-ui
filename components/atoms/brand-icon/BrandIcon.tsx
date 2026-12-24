import type { ComponentProps } from 'react';
import { clsx } from 'clsx';
import type { WithoutStyle } from '@/types/without-style';
import css from './BrandIcon.module.scss';

// Tabler Icons' brand outlines (MIT), on the same 24px grid as Lucide.
const BRAND_PATHS = {
    instagram: [
        'M4 8a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4z',
        'M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0',
        'M16.5 7.5v.01',
    ],
    tiktok: ['M9 12a4 4 0 1 0 4 4v-16a5 5 0 0 0 5 5'],
    facebook: ['M7 10v4h3v7h4v-7h3l1 -4h-4v-2a1 1 0 0 1 1 -1h3v-4h-3a5 5 0 0 0 -5 5v2h-3'],
    whatsApp: [
        'M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9',
        'M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1',
    ],
} as const;

type BrandIconProps = Omit<WithoutStyle<ComponentProps<'svg'>>, 'children'> & {
    brand: keyof typeof BRAND_PATHS;
};

export function BrandIcon(props: Readonly<BrandIconProps>) {
    const { brand, className, ...rest } = props;

    return (
        <svg
            className={clsx(css['brand-icon'], className)}
            width="24"
            height="24"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
            {...rest}
        >
            {BRAND_PATHS[brand].map(path => (
                <path key={path} d={path} />
            ))}
        </svg>
    );
}
