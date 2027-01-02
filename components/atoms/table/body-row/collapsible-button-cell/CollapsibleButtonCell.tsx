import { clsx } from 'clsx';
import { useDictionary } from '@/hooks/use-dictionary/use-dictionary';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import { resolveStateProps } from '@/utils/resolve-state-props';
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
    /** In a stacked row, below the data instead of beside it. */
    isOnOwnLine?: boolean;
};

export function CollapsibleButtonCell<R extends Row>(props: Readonly<CollapsibleButtonCellProps<R>>) {
    const { t } = useDictionary();
    const { row, rowIndex, rowKey, rowNameIds, collapsibleRowId, collapsibleRowConfig, isOnOwnLine } = props;
    const { label = t('table.moreInfoAbout'), buttonAttributes, buttonCellAttributes, onToggle } = collapsibleRowConfig;

    const { className, ...cellAttributes } =
        resolveStateProps({ props: buttonCellAttributes, state: { row, rowIndex } }) ?? {};
    const collapsibleButtonAttributes = resolveStateProps({ props: buttonAttributes, state: { row, rowIndex } });

    // Adds the row here, so a Server Component Table doesn't send every row's data to the browser with its button.
    function onToggleCollapsibleButton(open: boolean) {
        onToggle?.({ row, rowIndex, open });
    }

    return (
        <td
            role="cell"
            className={clsx(
                css.cell,
                isOnOwnLine && css['on-own-line'],
                resolveStateClassName({ className, state: { row, rowIndex } }),
            )}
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
