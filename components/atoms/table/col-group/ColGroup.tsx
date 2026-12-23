import type { TableColumn } from '../types/table-column';
import type { Row } from '../types/row';
import css from './ColGroup.module.scss';

type ColGroupProps<R extends Row> = {
    columns: TableColumn<R>[];
    isSelectable?: boolean;
    isCollapsible?: boolean;
    hasRowAction?: boolean;
};

export function ColGroup<R extends Row>(props: Readonly<ColGroupProps<R>>) {
    const { columns, isSelectable, isCollapsible, hasRowAction } = props;

    return (
        <colgroup className={css['col-group']}>
            {isSelectable && <col className={css['checkbox-column']} />}

            {columns.map(column => (
                <col key={column.alternativeKey ?? column.header} data-column-width={column.width} />
            ))}

            {isCollapsible && <col className={css['collapsible-button-column']} />}

            {hasRowAction && <col className={css['row-action-column']} />}
        </colgroup>
    );
}
