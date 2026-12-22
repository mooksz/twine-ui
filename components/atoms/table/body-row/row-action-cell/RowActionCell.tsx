import { clsx } from 'clsx';
import { dictionary } from '@/dictionary/dictionary';
import { isFunc } from '@/utils/is-func';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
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

    const { className, ...attributes } =
        (isFunc(cellAttributes) ? cellAttributes({ row, rowIndex }) : cellAttributes) ?? {};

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
                    attributes={
                        isFunc(rowActionConfig.buttonAttributes)
                            ? rowActionConfig.buttonAttributes({ row, rowIndex })
                            : rowActionConfig.buttonAttributes
                    }
                />
            ) : (
                <RowActionLink
                    label={label}
                    rowNameIds={rowNameIds}
                    attributes={
                        isFunc(rowActionConfig.linkAttributes)
                            ? rowActionConfig.linkAttributes({ row, rowIndex })
                            : rowActionConfig.linkAttributes
                    }
                />
            )}
        </td>
    );
}
