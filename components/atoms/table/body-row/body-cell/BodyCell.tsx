import { clsx } from 'clsx';
import { isFunc } from '@/utils/is-func';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import { resolveStateProps } from '@/utils/resolve-state-props';
import type { TableColumn } from '../../types/table-column';
import type { Row } from '../../types/row';
import css from './BodyCell.module.scss';

type BodyCellProps<R extends Row> = {
    id?: string;
    row: R;
    rowIndex: number;
    column: TableColumn<R>;
    isRowHeader?: boolean;
};

export function BodyCell<R extends Row>(props: Readonly<BodyCellProps<R>>) {
    const { id, row, rowIndex, column, isRowHeader } = props;
    const { header, headerSrOnly, renderer, cellAttributes } = column;
    const {
        id: cellId,
        className,
        ...attributes
    } = resolveStateProps({ props: cellAttributes, state: { row, rowIndex } }) ?? {};

    const Cell = isRowHeader ? 'th' : 'td';

    return (
        <Cell
            role={isRowHeader ? 'rowheader' : 'cell'}
            id={id ?? cellId}
            scope={isRowHeader ? 'row' : undefined}
            /*
             * The stacked layout shows this header before the value. A headerSrOnly header is left out, because
             * it must stay invisible in every layout. Screen readers already get it from the column header.
             */
            data-header={headerSrOnly ? undefined : header}
            className={clsx(css.cell, resolveStateClassName({ className, state: { row, rowIndex } }))}
            {...attributes}
        >
            <div className={css.value}>{isFunc(renderer) ? renderer({ row, rowIndex }) : renderer}</div>
        </Cell>
    );
}
