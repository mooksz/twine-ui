import type { Route } from 'next';
import type { ComponentProps } from 'react';
import type { Link } from '../../link/Link';
import type { Row, TableRowState } from './row';
import type { TableCellAttributes } from './table-column';

/** Without what the table sets itself, like the link's name: that's the `label` and the row's name. */
type TableRowActionLinkProps = Omit<
    ComponentProps<typeof Link>,
    | 'aria-label'
    | 'aria-labelledby'
    | 'children'
    | 'className'
    | 'href'
    | 'icon'
    | 'iconOnly'
    | 'iconPosition'
    | 'variant'
> & { href: Route; className?: string };

export type TableRowActionConfig<R extends Row> = {
    /** The props of the link. With `disabled`, the row isn't clickable. */
    props: TableRowActionLinkProps | ((state: TableRowState<R>) => TableRowActionLinkProps);
    /** The hidden text of the link, before the row's name: "View" by default. */
    label?: string;
    /** The hidden header of the column with the links: "View" by default. */
    columnLabel?: string;
    /** For the cell around the link. */
    cellAttributes?: TableCellAttributes<R> | ((state: TableRowState<R>) => TableCellAttributes<R>);
};
