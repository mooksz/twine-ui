import type { ReactNode } from 'react';
import { clsx } from 'clsx';
import { dictionary } from '@/dictionary/dictionary';
import { SelectAllCheckbox } from '../../select-all-checkbox/SelectAllCheckbox';
import type { Row } from '../../types/row';
import type { TableSelectableConfig } from '../../types/table-selectable-config';
import css from './SelectAllCell.module.scss';

type SelectAllCellProps<R extends Row> = {
    rows: R[];
    selectableConfig: TableSelectableConfig<R>;
    label?: ReactNode;
};

export function SelectAllCell<R extends Row>(props: Readonly<SelectAllCellProps<R>>) {
    const { rows, selectableConfig, label } = props;
    const { className, ...cellAttributes } = selectableConfig.headerCellAttributes ?? {};

    return (
        <th
            role="columnheader"
            scope="col"
            aria-label={dictionary('table.select')}
            className={clsx(css.cell, className)}
            {...cellAttributes}
        >
            <SelectAllCheckbox isInHeader rows={rows} selectableConfig={selectableConfig} label={label} />
        </th>
    );
}
