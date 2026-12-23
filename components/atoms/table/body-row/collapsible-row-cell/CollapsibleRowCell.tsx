import { clsx } from 'clsx';
import { isFunc } from '@/utils/is-func';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import { resolveStateProps } from '@/utils/resolve-state-props';
import type { Row } from '../../types/row';
import type { TableCollapsibleRowConfig } from '../../types/table-collapsible-row-config';
import css from './CollapsibleRowCell.module.scss';

type CollapsibleRowCellProps<R extends Row> = {
    row: R;
    rowIndex: number;
    columnCount: number;
    collapsibleRowConfig: TableCollapsibleRowConfig<R>;
};

export function CollapsibleRowCell<R extends Row>(props: Readonly<CollapsibleRowCellProps<R>>) {
    const { row, rowIndex, columnCount, collapsibleRowConfig } = props;
    const { renderer, cellAttributes, unwrap } = collapsibleRowConfig;

    const content = isFunc(renderer) ? renderer({ row, rowIndex, columnCount }) : renderer;

    if (unwrap) return content;

    const { className, ...attributes } = resolveStateProps({ props: cellAttributes, state: { row, rowIndex } }) ?? {};

    return (
        <td
            role="cell"
            colSpan={columnCount}
            className={clsx(css.cell, resolveStateClassName({ className, state: { row, rowIndex } }))}
            {...attributes}
        >
            {content}
        </td>
    );
}
