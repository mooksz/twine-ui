import { SelectAllCheckbox } from '../select-all-checkbox/SelectAllCheckbox';
import type { Row } from '../types/row';
import type { TableSelectableConfig } from '../types/table-selectable-config';
import css from './BottomSelectAllRow.module.scss';

type BottomSelectAllRowProps<R extends Row> = {
    rows: R[];
    selectableConfig: TableSelectableConfig<R>;
    columnCount: number;
};

/** The first row of the footer, with the "select all" checkbox. */
export function BottomSelectAllRow<R extends Row>(props: Readonly<BottomSelectAllRowProps<R>>) {
    const { rows, selectableConfig, columnCount } = props;

    return (
        <tr role="row">
            <td role="cell" colSpan={columnCount} className={css.cell}>
                <SelectAllCheckbox location="bottom" rows={rows} selectableConfig={selectableConfig} />
            </td>
        </tr>
    );
}
