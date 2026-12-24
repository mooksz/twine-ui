import { SelectAllCheckbox } from '../select-all-checkbox/SelectAllCheckbox';
import type { Row } from '../types/row';
import type { TableSelectableConfig } from '../types/table-selectable-config';
import css from './BottomSelectAll.module.scss';

type BottomSelectAllProps<R extends Row> = {
    rows: R[];
    selectableConfig: TableSelectableConfig<R>;
};

export function BottomSelectAll<R extends Row>(props: Readonly<BottomSelectAllProps<R>>) {
    const { rows, selectableConfig } = props;

    return (
        <div className={css['bottom-select-all']}>
            <SelectAllCheckbox location="bottom" rows={rows} selectableConfig={selectableConfig} />
        </div>
    );
}
