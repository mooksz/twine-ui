import { clsx } from 'clsx';
import { dictionary } from '@/dictionary/dictionary';
import { Checkbox } from '../../../checkbox/Checkbox';
import type { Row } from '../../types/row';
import type { TableSelectableConfig } from '../../types/table-selectable-config';
import { getSelectAllProps } from '../../utils/get-select-all-props';
import css from './SelectAllCell.module.scss';

type SelectAllCellProps<R extends Row> = {
    rows: R[];
    selectable: TableSelectableConfig<R>;
};

export function SelectAllCell<R extends Row>(props: Readonly<SelectAllCellProps<R>>) {
    const { rows, selectable } = props;
    const { className, ...cellAttributes } = selectable.checkAllCellAttributes ?? {};
    const selectAllProps = getSelectAllProps({ rows, selectable });
    const { className: checkboxClassName, ...checkboxProps } = selectAllProps ?? {};

    return (
        <th role="columnheader" scope="col" className={clsx(css.cell, className)} {...cellAttributes}>
            {selectAllProps ? (
                <Checkbox
                    label={<span className={clsx(css.label, 'sr-only')}>{dictionary('table.selectAll')}</span>}
                    className={clsx(css.checkbox, checkboxClassName)}
                    {...checkboxProps}
                />
            ) : (
                <span className="sr-only">{dictionary('table.select')}</span>
            )}
        </th>
    );
}
