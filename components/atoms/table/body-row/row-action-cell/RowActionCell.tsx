import { clsx } from 'clsx';
import { ArrowRight } from 'lucide-react';
import { useId } from 'react';
import { dictionary } from '@/dictionary/dictionary';
import { isFunc } from '@/utils/is-func';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import { Link } from '../../../link/Link';
import type { Row } from '../../types/row';
import type { TableRowActionConfig } from '../../types/table-row-action-config';
import css from './RowActionCell.module.scss';

type RowActionCellProps<R extends Row> = {
    row: R;
    rowIndex: number;
    /** The ids of the elements that name the row. */
    rowNameIds: string;
    rowActionConfig: TableRowActionConfig<R>;
};

export function RowActionCell<R extends Row>(props: Readonly<RowActionCellProps<R>>) {
    const { row, rowIndex, rowNameIds, rowActionConfig } = props;
    const { label = dictionary('table.view'), props: linkProps, cellAttributes } = rowActionConfig;
    const linkId = useId();

    const {
        id = linkId,
        className: linkClassName,
        ...restLinkProps
    } = isFunc(linkProps) ? linkProps({ row, rowIndex }) : linkProps;
    const { className, ...attributes } =
        (isFunc(cellAttributes) ? cellAttributes({ row, rowIndex }) : cellAttributes) ?? {};

    return (
        <td
            role="cell"
            className={clsx(css.cell, resolveStateClassName({ className, state: { row, rowIndex } }))}
            {...attributes}
        >
            <Link
                id={id}
                variant="tertiary"
                iconOnly
                icon={<ArrowRight />}
                className={clsx(css.link, linkClassName)}
                aria-label={label}
                // Its own id stands for its aria-label, so the name is the label plus the row's name.
                aria-labelledby={`${id} ${rowNameIds}`}
                {...restLinkProps}
            />
        </td>
    );
}
