import { clsx } from 'clsx';
import Image from 'next/image';
import type { ImageProps } from 'next/image';
import type { ComponentProps } from 'react';
import { toAttributeSelector } from '@/utils/to-attribute-selector';
import type { WithoutStyle } from '@/types/without-style';
import { Style } from '../style/Style';
import css from './ImageGrid.module.scss';
import { type ColumnCount, getColumnSizes } from './utils/get-column-sizes';
import { getImageData } from './utils/get-image-data';
import { getMasonryRowSpan } from './utils/get-masonry-row-span';

type ImageGridImage = Omit<WithoutStyle<ImageProps>, 'fill' | 'sizes'>;

type ImageGridLayout = 'grid' | 'masonry';

type ImageGridProps = WithoutStyle<ComponentProps<'div'>> & {
    /** Each image's width and height come from its static import, or are passed with its URL. */
    images: ImageGridImage[];
    /** `grid`: even tiles, cropped to fill. `masonry`: each image at its own height. */
    layout?: ImageGridLayout;
    /** How wide an image shows on the page, for next/image to pick a size (default: worked out from the columns). */
    sizes?: string;
    columns?: ColumnCount;
    columnsPhablet?: ColumnCount;
    columnsTablet?: ColumnCount;
    columnsLaptop?: ColumnCount;
    columnsDesktop?: ColumnCount;
};

export function ImageGrid(props: Readonly<ImageGridProps>) {
    const {
        images,
        layout = 'grid',
        columns = 1,
        columnsPhablet = columns,
        columnsTablet = 2,
        columnsLaptop = 3,
        columnsDesktop = columnsLaptop,
        sizes = getColumnSizes({ columns, columnsPhablet, columnsTablet, columnsLaptop, columnsDesktop }),
        className,
        ...rest
    } = props;
    const isMasonry = layout === 'masonry';
    const masonryRowSpans = isMasonry ? images.map(image => getMasonryRowSpan(getImageData(image))) : [];

    return (
        <div className={clsx(isMasonry && css['masonry-container'], className)} {...rest}>
            <Style
                styles={masonryRowSpans.map(rowSpan => ({
                    selector: toAttributeSelector({ attribute: 'data-masonry-row-span', value: rowSpan }),
                    style: { gridRowEnd: `span ${rowSpan}` },
                }))}
            />

            <ul
                className={clsx(
                    css[layout],
                    css[`columns-${columns}`],
                    css[`phablet-columns-${columnsPhablet}`],
                    css[`tablet-columns-${columnsTablet}`],
                    css[`laptop-columns-${columnsLaptop}`],
                    css[`desktop-columns-${columnsDesktop}`],
                )}
            >
                {images.map((image, index) => {
                    const imageData = getImageData(image);

                    return (
                        <li
                            key={imageData.src}
                            className={isMasonry ? css['masonry-item'] : undefined}
                            data-masonry-row-span={masonryRowSpans[index]}
                        >
                            <Image
                                {...image}
                                alt={image.alt}
                                sizes={sizes}
                                className={clsx(isMasonry ? css['masonry-image'] : css['grid-image'], image.className)}
                            />
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
