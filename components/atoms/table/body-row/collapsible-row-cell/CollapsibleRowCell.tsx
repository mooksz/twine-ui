import { clsx } from 'clsx';
import { isFunc } from '@/utils/is-func';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import { resolveStateProps } from '@/utils/resolve-state-props';
import type { Row } from '../../types/row';
import type { TableCollapsibleRowConfig } from '../../types/table-collapsible-row-config';
import { UntilFoundContent } from './until-found-content/UntilFoundContent';
import css from './CollapsibleRowCell.module.scss';

type CollapsibleRowCellProps<R extends Row> = {
    row: R;
    rowIndex: number;
    rowKey: string;
    columnCount: number;
    collapsibleRowConfig: TableCollapsibleRowConfig<R>;
};

export function CollapsibleRowCell<R extends Row>(props: Readonly<CollapsibleRowCellProps<R>>) {
    const { row, rowIndex, rowKey, columnCount, collapsibleRowConfig } = props;
    const { renderer, cellAttributes, unwrap, hiddenUntilFound, onToggle } = collapsibleRowConfig;

    const content = isFunc(renderer) ? renderer({ row, rowIndex, columnCount }) : renderer;

    if (unwrap) return content;

    const { className, ...attributes } = resolveStateProps({ props: cellAttributes, state: { row, rowIndex } }) ?? {};

    // Adds the row here, so a Server Component Table doesn't send every row's data to the browser with its content.
    function onToggleCollapsibleRow(open: boolean) {
        onToggle?.({ row, rowIndex, open });
    }

    return (
        <td
            role="cell"
            colSpan={columnCount}
            className={clsx(
                css.cell,
                hiddenUntilFound && css['hidden-until-found'],
                resolveStateClassName({ className, state: { row, rowIndex } }),
            )}
            {...attributes}
        >
            {hiddenUntilFound ? (
                <UntilFoundContent rowKey={rowKey} onToggle={onToggle && onToggleCollapsibleRow}>
                    {content}
                </UntilFoundContent>
            ) : (
                content
            )}
        </td>
    );
}
