import { clsx } from 'clsx';
import { dictionary } from '@/dictionary/dictionary';
import { isFunc } from '@/utils/is-func';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import type { Row } from '../../types/row';
import type { TableCollapsibleRowConfig } from '../../types/table-collapsible-row-config';
import { CollapsibleButton } from './collapsible-button/CollapsibleButton';
import css from './CollapsibleButtonCell.module.scss';

type CollapsibleButtonCellProps<R extends Row> = {
    row: R;
    rowIndex: number;
    rowKey: string;
    /** The ids of the elements that name the row. */
    rowNameIds: string;
    collapsibleRowId: string;
    collapsibleRowConfig: TableCollapsibleRowConfig<R>;
};

export function CollapsibleButtonCell<R extends Row>(props: Readonly<CollapsibleButtonCellProps<R>>) {
    const { row, rowIndex, rowKey, rowNameIds, collapsibleRowId, collapsibleRowConfig } = props;
    const {
        label = dictionary('table.moreInfoButton'),
        buttonAttributes,
        buttonCellAttributes,
        onToggle,
    } = collapsibleRowConfig;

    const { className, ...cellAttributes } =
        (isFunc(buttonCellAttributes) ? buttonCellAttributes({ row, rowIndex }) : buttonCellAttributes) ?? {};
    const collapsibleButtonAttributes = isFunc(buttonAttributes)
        ? buttonAttributes({ row, rowIndex })
        : buttonAttributes;

    // Adds the row here, so a Server Component Table doesn't send every row's data to the browser with its button.
    function onToggleCollapsibleButton(open: boolean) {
        onToggle?.({ row, rowIndex, open });
    }

    return (
        <td
            role="cell"
            className={clsx(css.cell, resolveStateClassName({ className, state: { row, rowIndex } }))}
            {...cellAttributes}
        >
            <CollapsibleButton
                rowKey={rowKey}
                label={label}
                rowNameIds={rowNameIds}
                collapsibleRowId={collapsibleRowId}
                attributes={collapsibleButtonAttributes}
                onToggle={onToggle && onToggleCollapsibleButton}
            />
        </td>
    );
}
