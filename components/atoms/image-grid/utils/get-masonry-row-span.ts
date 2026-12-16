// ImageGrid.module.scss sizes a masonry row at 1/100 of a column's width.
const ROWS_PER_COLUMN_WIDTH = 100;

const GAP_ROWS = 5;

export function getMasonryRowSpan(size: { width: number; height: number }) {
    const { width, height } = size;

    return Math.round((height / width) * ROWS_PER_COLUMN_WIDTH) + GAP_ROWS;
}
