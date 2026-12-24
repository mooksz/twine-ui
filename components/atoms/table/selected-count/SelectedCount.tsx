import { dictionary } from '@/dictionary/dictionary';
import { resolveStateProps } from '@/utils/resolve-state-props';
import type { Row } from '../types/row';
import type { TableSelectableConfig } from '../types/table-selectable-config';

type SelectedCountProps<R extends Row> = {
    selectableConfig: TableSelectableConfig<R>;
};

/** Also rendered at "0 selected": a screen reader can miss a status that's added together with its text. */
export function SelectedCount<R extends Row>(props: Readonly<SelectedCountProps<R>>) {
    const { selectableConfig } = props;
    const { selectedItems, announceSelectedCount = true, selectedCountLabel } = selectableConfig;
    const selectedCount = selectedItems.length;

    if (!announceSelectedCount) return null;

    return (
        <div role="status" className="sr-only">
            {resolveStateProps({
                props: selectedCountLabel ?? dictionary('table.selectedCount', { count: selectedCount }),
                state: { selectedCount },
            })}
        </div>
    );
}
