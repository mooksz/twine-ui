// A full Container (--container-max-width, 70rem) without its 1rem padding on each side.
const CONTAINER_CONTENT_WIDTH_REM = 68;
const CONTAINER_MAX_WIDTH_PX = 1120;

// --grid-gap, the gap between the columns.
const GAP_REM = 1;

// The breakpoints of styles/_breakpoints.scss.
const PHABLET_PX = 576;
const TABLET_PX = 768;
const LAPTOP_PX = 992;
const DESKTOP_PX = 1200;

export type ColumnCount = 1 | 2 | 3 | 4;

export type ColumnCounts = {
    columns: ColumnCount;
    columnsPhablet: ColumnCount;
    columnsTablet: ColumnCount;
    columnsLaptop: ColumnCount;
    columnsDesktop: ColumnCount;
};

function getViewportColumnWidth(columns: ColumnCount) {
    return `${Math.round(100 / columns)}vw`;
}

function getContainerColumnWidth(columns: ColumnCount) {
    return `${(CONTAINER_CONTENT_WIDTH_REM - (columns - 1) * GAP_REM) / columns}rem`;
}

/** The next/image `sizes` for images in columns per breakpoint, capped at a full Container's width. */
export function getColumnSizes(counts: ColumnCounts) {
    const { columns, columnsPhablet, columnsTablet, columnsLaptop, columnsDesktop } = counts;

    // Narrowest first, so a size equal to the one below it can be left out.
    const conditions = [
        { minWidth: 0, size: getViewportColumnWidth(columns) },
        { minWidth: PHABLET_PX, size: getViewportColumnWidth(columnsPhablet) },
        { minWidth: TABLET_PX, size: getViewportColumnWidth(columnsTablet) },
        { minWidth: LAPTOP_PX, size: getViewportColumnWidth(columnsLaptop) },
        { minWidth: CONTAINER_MAX_WIDTH_PX, size: getContainerColumnWidth(columnsLaptop) },
        { minWidth: DESKTOP_PX, size: getContainerColumnWidth(columnsDesktop) },
    ];

    return (
        conditions
            // Leaves out a breakpoint whose size equals the one before it, since the narrower one already covers it.
            .filter((condition, index, all) => index === 0 || condition.size !== all[index - 1].size)
            .toReversed()
            .map(({ minWidth, size }) => (minWidth === 0 ? size : `(min-width: ${minWidth}px) ${size}`))
            .join(', ')
    );
}
