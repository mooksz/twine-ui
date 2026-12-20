import { clsx } from 'clsx';
import { dictionary } from '@/dictionary/dictionary';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import type { Row } from '../../types/row';
import type { TableCollapsibleRowConfig } from '../../types/table-collapsible-row-config';
import { ToggleButton } from './toggle-button/ToggleButton';
import css from './ToggleCell.module.scss';

type ToggleCellProps<R extends Row> = {
    row: R;
    rowIndex: number;
    rowKey: string;
    /** The ids of the elements that name the row. */
    rowNameIds: string;
    contentRowId: string;
    collapsibleRow: TableCollapsibleRowConfig<R>;
};

export function ToggleCell<R extends Row>(props: Readonly<ToggleCellProps<R>>) {
    const { row, rowIndex, rowKey, rowNameIds, contentRowId, collapsibleRow } = props;
    const {
        label = dictionary('table.moreInfoAbout'),
        buttonAttributes,
        buttonCellAttributes,
        onToggle,
    } = collapsibleRow;

    const { className, ...cellAttributes } =
        (typeof buttonCellAttributes === 'function' ? buttonCellAttributes({ row, rowIndex }) : buttonCellAttributes) ??
        {};
    const toggleAttributes =
        typeof buttonAttributes === 'function' ? buttonAttributes({ row, rowIndex }) : buttonAttributes;

    return (
        <td
            role="cell"
            className={clsx(css.cell, resolveStateClassName({ className, state: { row, rowIndex } }))}
            {...cellAttributes}
        >
            <ToggleButton
                rowKey={rowKey}
                label={label}
                rowNameIds={rowNameIds}
                contentRowId={contentRowId}
                attributes={toggleAttributes}
                // Only a function when there is an onToggle: a Server Component can't pass one to the button.
                onToggle={onToggle && (open => onToggle({ row, rowIndex, open }))}
            />
        </td>
    );
}
