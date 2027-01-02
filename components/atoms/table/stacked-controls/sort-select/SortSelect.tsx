'use client';

import { useDictionary } from '@/hooks/use-dictionary/use-dictionary';
import type { SortDirection } from '@/types/sort-direction';
import { FormField } from '../../../form-field/FormField';
import { Select } from '../../../select/Select';
import { useTableSort } from '../../hooks/use-table-sort/use-table-sort';
import type { Row } from '../../types/row';
import type { TableColumn } from '../../types/table-column';
import type { TableSortChange, TableSortSelectAttributes, TableSortUrlState } from '../../types/table-sort-config';

const SORT_DIRECTIONS: SortDirection[] = ['ascending', 'descending'];

type SortSelectProps<K extends string> = {
    columns: Pick<TableColumn<Row, K>, 'header' | 'sortableKey' | 'sortLabels'>[];
    activeSortKey: string | null;
    activeSortDirection: SortDirection | null;
    urlState?: TableSortUrlState;
    onSort?: (change: TableSortChange<K>) => void;
    loading?: boolean;
    label?: string;
    attributes?: TableSortSelectAttributes;
};

export function SortSelect<K extends string>(props: Readonly<SortSelectProps<K>>) {
    const { t } = useDictionary();
    const {
        columns,
        activeSortKey,
        activeSortDirection,
        urlState,
        onSort,
        loading,
        label = t('table.sortBy'),
        attributes,
    } = props;
    const { sort } = useTableSort({ urlState, onSort });

    const options = columns.flatMap(({ header, sortableKey, sortLabels }) => {
        if (!sortableKey) return [];

        return SORT_DIRECTIONS.map(direction => ({
            label: `${header} (${sortLabels?.[direction] ?? t(`table.${direction}`)})`,
            value: `${sortableKey}-${direction}`,
            sortKey: sortableKey,
            direction,
        }));
    });

    const activeOption = options.find(
        ({ sortKey, direction }) => sortKey === activeSortKey && direction === activeSortDirection,
    );

    function onValueChangeSortSelect(value: string | null) {
        // Always found: the Select only reports its own options, and it can't be cleared.
        const { sortKey, direction } = options.find(option => option.value === value)!;

        sort({ sortKey, direction });
    }

    return (
        <FormField
            label={label}
            control={
                <Select
                    options={options}
                    value={activeOption?.value ?? null}
                    clearable={false}
                    // Not disabled: that would drop the keyboard focus after choosing an option.
                    readOnly={loading}
                    onValueChange={onValueChangeSortSelect}
                    {...attributes}
                />
            }
        />
    );
}
