'use client';

import { useDictionary } from '@/hooks/use-dictionary/use-dictionary';
import type { Row } from '../types/row';
import type { TableSelectableConfig } from '../types/table-selectable-config';

type SelectedCountProps<R extends Row> = {
    selectableConfig: TableSelectableConfig<R>;
};

/** Also rendered at "0 selected": a screen reader can miss a status that's added together with its text. */
export function SelectedCount<R extends Row>(props: Readonly<SelectedCountProps<R>>) {
    const { t } = useDictionary();
    const { selectableConfig } = props;
    const {
        selectedItems,
        announceSelectedCount = true,
        selectedCountLabel = t('table.selectedCount', { count: selectedItems.length }),
    } = selectableConfig;

    if (!announceSelectedCount) return null;

    return (
        <div role="status" className="sr-only">
            {typeof selectedCountLabel === 'function'
                ? selectedCountLabel({ selectedCount: selectedItems.length })
                : selectedCountLabel}
        </div>
    );
}
