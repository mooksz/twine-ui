import { clsx } from 'clsx';
import type { TableColumn } from '../../types/table-column';
import type { Row } from '../../types/row';
import css from './HeadCell.module.scss';

type HeadCellProps<R extends Row> = {
    column: TableColumn<R>;
};

export function HeadCell<R extends Row>(props: Readonly<HeadCellProps<R>>) {
    const { column } = props;
    const { label, labelSrOnly, minWidth, headerCellAttributes } = column;
    const { className, style, ...attributes } = headerCellAttributes ?? {};

    return (
        <th scope="col" className={clsx(css.cell, className)} style={{ minWidth, ...style }} {...attributes}>
            <span className={clsx(labelSrOnly && 'sr-only')}>{label}</span>
        </th>
    );
}
