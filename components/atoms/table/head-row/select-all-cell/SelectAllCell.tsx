import { clsx } from 'clsx';
import { dictionary } from '@/dictionary/dictionary';
import { SelectAllCheckbox } from '../../select-all-checkbox/SelectAllCheckbox';
import type { Row } from '../../types/row';
import type { TableSelectableConfig } from '../../types/table-selectable-config';
import css from './SelectAllCell.module.scss';

type SelectAllCellProps<R extends Row> = {
    rows: R[];
    selectableConfig: TableSelectableConfig<R>;
};

export function SelectAllCell<R extends Row>(props: Readonly<SelectAllCellProps<R>>) {
    const { rows, selectableConfig } = props;
    const { className, ...cellAttributes } = selectableConfig.checkAllCellAttributes ?? {};

    return (
        <th
            role="columnheader"
            scope="col"
            aria-label={dictionary('table.select')}
            className={clsx(css.cell, className)}
            {...cellAttributes}
        >
            <SelectAllCheckbox isInHeader rows={rows} selectableConfig={selectableConfig} />
        </th>
    );
}
