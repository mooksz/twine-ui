import { clsx } from 'clsx';
import type { TableFooterRow } from '../types/table-footer-config';
import { FootCell } from './foot-cell/FootCell';
import css from './FootRow.module.scss';

type FootRowProps = {
    footerRow: TableFooterRow;
    columnCount: number;
};

export function FootRow(props: Readonly<FootRowProps>) {
    const { footerRow, columnCount } = props;
    const { className, ...rowAttributes } = footerRow.rowAttributes ?? {};

    return (
        <tr role="row" className={clsx(css.row, className)} {...rowAttributes}>
            {footerRow.cells.map((footerCell, cellIndex) => (
                <FootCell key={cellIndex} footerCell={footerCell} columnCount={columnCount} />
            ))}
        </tr>
    );
}
