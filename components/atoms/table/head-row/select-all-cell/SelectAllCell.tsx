import { clsx } from 'clsx';
import { dictionary } from '@/dictionary/dictionary';
import { SelectAllCheckbox } from '../../select-all-checkbox/SelectAllCheckbox';
import type { Row } from '../../types/row';
import type { TableSelectableConfig } from '../../types/table-selectable-config';
import css from './SelectAllCell.module.scss';

type SelectAllCellProps<R extends Row> = {
    rows: R[];
    selectable: TableSelectableConfig<R>;
};

export function SelectAllCell<R extends Row>(props: Readonly<SelectAllCellProps<R>>) {
    const { rows, selectable } = props;
    const { className, ...cellAttributes } = selectable.checkAllCellAttributes ?? {};

    return (
        <th role="columnheader" scope="col" className={clsx(css.cell, className)} {...cellAttributes}>
            <SelectAllCheckbox
                label={<span className={clsx(css.label, 'sr-only')}>{dictionary('table.selectAll')}</span>}
                fallback={<span className="sr-only">{dictionary('table.select')}</span>}
                className={css.checkbox}
                rows={rows}
                selectable={selectable}
            />
        </th>
    );
}
