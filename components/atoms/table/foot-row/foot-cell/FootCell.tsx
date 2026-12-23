import { clsx } from 'clsx';
import type { ComponentProps } from 'react';
import { isFunc } from '@/utils/is-func';
import type { Row } from '../../types/row';
import type { TableColumn } from '../../types/table-column';
import type { TableFooterCell } from '../../types/table-footer-config';
import css from './FootCell.module.scss';

type FootCellProps<R extends Row> = {
    renderer: TableFooterCell['renderer'];
    /** The column the cell is under. Its label shows before the value when stacked, like in the rows. */
    column?: TableColumn<R>;
    columnCount: number;
    attributes: ComponentProps<'td'>;
};

export function FootCell<R extends Row>(props: Readonly<FootCellProps<R>>) {
    const { renderer, column, columnCount, attributes } = props;
    const { className, ...cellAttributes } = attributes;

    return (
        <td
            role="cell"
            data-label={column?.labelSrOnly ? undefined : column?.label}
            className={clsx(css.cell, className)}
            {...cellAttributes}
        >
            <div>{isFunc(renderer) ? renderer({ columnCount }) : renderer}</div>
        </td>
    );
}
