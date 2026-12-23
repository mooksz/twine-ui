import { dictionary } from '@/dictionary/dictionary';
import type { SortDirection } from '@/types/sort-direction';
import { FormField } from '../../../form-field/FormField';
import { Select } from '../../../select/Select';
import type { Row } from '../../types/row';
import type { TableColumn } from '../../types/table-column';
import type { TableSortConfig } from '../../types/table-sort-config';

const SORT_DIRECTIONS: SortDirection[] = ['ascending', 'descending'];

type SortSelectProps<R extends Row, K extends string> = {
    columns: TableColumn<R, K>[];
    sortable: TableSortConfig<R, K>;
    loading?: boolean;
};

export function SortSelect<R extends Row, K extends string = string>(props: Readonly<SortSelectProps<R, K>>) {
    const { columns, sortable, loading } = props;
    const { activeSortKey, activeSortDirection, onSort, sortSelectAttributes } = sortable;

    const options = columns.flatMap(({ header, sortableKey }) => {
        if (!sortableKey) return [];

        return SORT_DIRECTIONS.map(direction => ({
            label: `${header} (${dictionary(`table.${direction}`)})`,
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

        onSort({ sortKey, direction });
    }

    return (
        <FormField
            label={dictionary('table.sortBy')}
            hideOptionalMarker
            control={
                <Select
                    options={options}
                    value={activeOption?.value ?? null}
                    clearable={false}
                    // Not disabled: that would drop the keyboard focus after choosing an option.
                    readOnly={loading}
                    onValueChange={onValueChangeSortSelect}
                    {...sortSelectAttributes}
                />
            }
        />
    );
}
