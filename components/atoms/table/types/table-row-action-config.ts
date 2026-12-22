import type { Route } from 'next';
import type { ComponentProps } from 'react';
import type { Button } from '../../button/Button';
import type { Link } from '../../link/Link';
import type { Row, TableRowState } from './row';
import type { TableCellAttributes } from './table-column';

/** What the table sets itself on the link or button, like its name: that's the `label` and the row's name. */
type TableRowActionOwnProps =
    'aria-label' | 'aria-labelledby' | 'children' | 'className' | 'icon' | 'iconOnly' | 'iconPosition' | 'variant';

type TableRowActionLinkProps = Omit<ComponentProps<typeof Link>, TableRowActionOwnProps | 'href'> & {
    href: Route;
    className?: string;
};

type TableRowActionButtonProps = Omit<
    ComponentProps<typeof Button>,
    TableRowActionOwnProps | 'nativeButton' | 'render'
> & { className?: string };

type TableRowLink<R extends Row> = {
    type?: 'link';
    /** The props of the link. With `disabled`, the row isn't clickable. */
    props: TableRowActionLinkProps | ((state: TableRowState<R>) => TableRowActionLinkProps);
};

type TableRowButton<R extends Row> = {
    /** For an `onClick` instead of a link, e.g. to open a Dialog. To go to a page, use a link. */
    type: 'button';
    /** The props of the button. With `disabled` or `loading`, the row isn't clickable. */
    props: TableRowActionButtonProps | ((state: TableRowState<R>) => TableRowActionButtonProps);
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
