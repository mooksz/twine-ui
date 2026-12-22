import type { ComponentProps } from 'react';
import type { Button } from '../../button/Button';
import type { Link } from '../../link/Link';
import type { Row, TableRowState } from './row';
import type { TableCellAttributes } from './table-column';

/** What the table sets itself on the link or button, like its name: that's the `label` and the row's name. */
type TableRowActionOwnAttributes =
    'aria-label' | 'aria-labelledby' | 'children' | 'icon' | 'iconOnly' | 'iconPosition' | 'variant';

type TableRowActionLinkAttributes = Omit<ComponentProps<typeof Link>, TableRowActionOwnAttributes>;

type TableRowActionButtonAttributes = Omit<
    ComponentProps<typeof Button>,
    TableRowActionOwnAttributes | 'className' | 'nativeButton' | 'render'
> & { className?: string };

type TableRowLink<R extends Row> = {
    type?: 'link';
    /** With `disabled`, the row isn't clickable. */
    linkAttributes: TableRowActionLinkAttributes | ((state: TableRowState<R>) => TableRowActionLinkAttributes);
};

type TableRowButton<R extends Row> = {
    /** For an `onClick` instead of a link, e.g. to open a Dialog. To go to a page, use a link. */
    type: 'button';
    /** With `disabled` or `loading`, the row isn't clickable. */
    buttonAttributes: TableRowActionButtonAttributes | ((state: TableRowState<R>) => TableRowActionButtonAttributes);
};

type TableRowLinkOrButton<R extends Row> = TableRowLink<R> | TableRowButton<R>;

export type TableRowActionConfig<R extends Row> = TableRowLinkOrButton<R> & {
    /** The hidden text of the link or button, before the row's name: "View" by default. */
    label?: string;
    /** The hidden header of the column with the links or buttons: "View" by default. */
    columnLabel?: string;
    /** For the cell around the link or button. */
    cellAttributes?: TableCellAttributes<R> | ((state: TableRowState<R>) => TableCellAttributes<R>);
};
