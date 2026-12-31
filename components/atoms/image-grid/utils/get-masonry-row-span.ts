// ImageGrid.module.scss sizes a masonry row at 1/100 of a column's width.
const ROWS_PER_COLUMN_WIDTH = 100;

const GAP_ROWS = 5;

type ImageSize = { width: number; height: number };

export function getMasonryRowSpan(size: ImageSize) {
    const { width, height } = size;

    return Math.round((height / width) * ROWS_PER_COLUMN_WIDTH) + GAP_ROWS;
}
