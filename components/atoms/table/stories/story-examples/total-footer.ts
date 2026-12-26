import type { TableFooterConfig } from '../../types/table-footer-config';

export const TOTAL_FOOTER: TableFooterConfig = {
    rows: [
        {
            cells: [
                {
                    renderer: 'All orders',
                    cellAttributes: ({ columnCount }) => ({ colSpan: columnCount - 1 }),
                },
                { renderer: '€256.45' },
            ],
        },
    ],
};
