import { clsx } from 'clsx';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import type { Row } from '../../types/row';
import type { TableCollapsibleRowConfig } from '../../types/table-collapsible-row-config';
import css from './ContentRow.module.scss';
import { OpenableRow } from './openable-row/OpenableRow';

type ContentRowProps<R extends Row> = {
    id: string;
    row: R;
    rowIndex: number;
    rowKey: string;
    columnCount: number;
    collapsibleRow: TableCollapsibleRowConfig<R>;
};

export function ContentRow<R extends Row>(props: Readonly<ContentRowProps<R>>) {
    const { id, row, rowIndex, rowKey, columnCount, collapsibleRow } = props;
    const { renderer, rowAttributes, cellAttributes, unwrap } = collapsibleRow;

    const {
        id: rowId,
        className: rowClassName,
        ...attributes
    } = (typeof rowAttributes === 'function' ? rowAttributes({ row, rowIndex }) : rowAttributes) ?? {};
    const { className: cellClassName, ...contentCellAttributes } =
        (typeof cellAttributes === 'function' ? cellAttributes({ row, rowIndex }) : cellAttributes) ?? {};

    const content = renderer({ row, rowIndex, columnCount });

    return (
        <OpenableRow
            id={id}
            rowKey={rowKey}
            className={clsx(css.row, resolveStateClassName({ className: rowClassName, state: { row, rowIndex } }))}
            {...attributes}
        >
            {unwrap ? (
                content
            ) : (
                <td
                    role="cell"
                    colSpan={columnCount}
                    className={clsx(
                        css.cell,
                        resolveStateClassName({ className: cellClassName, state: { row, rowIndex } }),
                    )}
                    {...contentCellAttributes}
                >
                    {content}
                </td>
            )}
        </OpenableRow>
    );
}
