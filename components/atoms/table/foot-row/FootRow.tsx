import { clsx } from 'clsx';
import { resolveStateProps } from '@/utils/resolve-state-props';
import type { Row } from '../types/row';
import type { TableColumn } from '../types/table-column';
import type { TableFooterRow } from '../types/table-footer-config';
import { FootCell } from './foot-cell/FootCell';
import css from './FootRow.module.scss';

type FootRowProps<R extends Row> = {
    footerRow: TableFooterRow;
    columns: TableColumn<R>[];
    columnCount: number;
    isSelectable?: boolean;
};

export function FootRow<R extends Row>(props: Readonly<FootRowProps<R>>) {
    const { footerRow, columns, columnCount, isSelectable } = props;
    const { className, ...rowAttributes } = footerRow.rowAttributes ?? {};

    const cells = footerRow.cells.map(({ renderer, cellAttributes }) => ({
        renderer,
        attributes: resolveStateProps({ props: cellAttributes, state: { columnCount } }) ?? {},
    }));

    // The column a cell is under, to label it when stacked. A cell that spans several columns has no label.
    function findColumn(cellIndex: number) {
        const { colSpan = 1 } = cells[cellIndex].attributes;

        if (colSpan > 1) return undefined;

        const precedingColumnCount = cells
            .slice(0, cellIndex)
            .reduce((total, { attributes }) => total + (attributes.colSpan ?? 1), 0);

        return columns[precedingColumnCount - (isSelectable ? 1 : 0)];
    }

    return (
        <tr role="row" className={clsx(css.row, className)} {...rowAttributes}>
            {cells.map(({ renderer, attributes }, cellIndex) => (
                <FootCell
                    key={cellIndex}
                    renderer={renderer}
                    column={findColumn(cellIndex)}
                    columnCount={columnCount}
                    attributes={attributes}
                />
            ))}
        </tr>
    );
}
