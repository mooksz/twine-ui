import { clsx } from 'clsx';
import { dictionary } from '@/dictionary/dictionary';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import { resolveStateProps } from '@/utils/resolve-state-props';
import type { Row } from '../../types/row';
import type { TableRowActionConfig } from '../../types/table-row-action-config';
import { RowActionButton } from './row-action-button/RowActionButton';
import { RowActionLink } from './row-action-link/RowActionLink';
import css from './RowActionCell.module.scss';

type RowActionCellProps<R extends Row> = {
    row: R;
    rowIndex: number;
    /** The ids of the elements that name the row. */
    rowNameIds: string;
    rowActionConfig: TableRowActionConfig<R>;
};

export function RowActionCell<R extends Row>(props: Readonly<RowActionCellProps<R>>) {
    const { row, rowIndex, rowNameIds, rowActionConfig } = props;
    const { label = dictionary('table.view'), cellAttributes } = rowActionConfig;

    const { className, ...attributes } = resolveStateProps({ props: cellAttributes, state: { row, rowIndex } }) ?? {};

    return (
        <td
            role="cell"
            className={clsx(css.cell, resolveStateClassName({ className, state: { row, rowIndex } }))}
            {...attributes}
        >
            {rowActionConfig.type === 'button' ? (
                <RowActionButton
                    label={label}
                    rowNameIds={rowNameIds}
                    attributes={resolveStateProps({
                        props: rowActionConfig.buttonAttributes,
                        state: { row, rowIndex },
                    })}
                />
            ) : (
                <RowActionLink
                    label={label}
                    rowNameIds={rowNameIds}
                    attributes={resolveStateProps({ props: rowActionConfig.linkAttributes, state: { row, rowIndex } })}
                />
            )}
        </td>
    );
}
