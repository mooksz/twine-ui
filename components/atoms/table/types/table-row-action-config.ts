import type { ComponentProps } from 'react';
import type { OmitStrict } from '@/types/omit-strict';
import type { Button } from '../../button/Button';
import type { Link } from '../../link/Link';
import type { Row, TableRowState } from './row';
import type { TableCellAttributes, TableHeaderCellAttributes } from './table-column';

/** What the table sets itself on the link or button, like its name: that's the `label` and the row's name. */
type TableRowActionOwnAttributes =
    'aria-label' | 'aria-labelledby' | 'children' | 'icon' | 'iconOnly' | 'iconPosition' | 'variant';

export type TableRowActionLinkAttributes = OmitStrict<ComponentProps<typeof Link>, TableRowActionOwnAttributes>;

export type TableRowActionButtonAttributes = OmitStrict<
    ComponentProps<typeof Button>,
    TableRowActionOwnAttributes | 'nativeButton' | 'render'
>;

type TableRowLink<R extends Row> = {
    type?: 'link';
    /** With `disabled`, the row isn't clickable. */
    linkAttributes: TableRowActionLinkAttributes | ((state: TableRowState<R>) => TableRowActionLinkAttributes);
    buttonAttributes?: never;
};

type TableRowButton<R extends Row> = {
    /** For an `onClick` instead of a link, e.g. to open a Dialog. To go to a page, use a link. */
    type: 'button';
    /**
     * With `disabled` or `loading`, the row isn't clickable. Like on Button, an explicit `disabled: false`
     * keeps it clickable while loading.
     */
    buttonAttributes: TableRowActionButtonAttributes | ((state: TableRowState<R>) => TableRowActionButtonAttributes);
    linkAttributes?: never;
};

type TableRowActionElementConfig<R extends Row> = TableRowLink<R> | TableRowButton<R>;

export type TableRowActionConfig<R extends Row> = TableRowActionElementConfig<R> & {
    /** The hidden text of the link or button, before the row's name: "View" by default. */
    label?: string;
    /** The hidden header of the column with the links or buttons: "View" by default. */
    header?: string;
    headerCellAttributes?: TableHeaderCellAttributes;
    /** For the cell around the link or button. */
    cellAttributes?: TableCellAttributes<R> | ((state: TableRowState<R>) => TableCellAttributes<R>);
};
