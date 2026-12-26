import { SelectAllCheckbox } from '../select-all-checkbox/SelectAllCheckbox';
import type { Row } from '../types/row';
import type { TableSelectableConfig } from '../types/table-selectable-config';
import css from './SelectAllRow.module.scss';

type SelectAllRowProps<R extends Row> = {
    rows: R[];
    selectableConfig: TableSelectableConfig<R>;
    columnCount: number;
};

/** The first row of the footer, with the "select all" checkbox at the bottom. */
export function SelectAllRow<R extends Row>(props: Readonly<SelectAllRowProps<R>>) {
    const { rows, selectableConfig, columnCount } = props;

    return (
        <tr role="row">
            <td role="cell" colSpan={columnCount} className={css.cell}>
                <SelectAllCheckbox location="bottom" rows={rows} selectableConfig={selectableConfig} />
            </td>
        </tr>
    );
}
