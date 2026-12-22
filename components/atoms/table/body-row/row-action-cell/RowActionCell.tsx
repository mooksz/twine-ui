import { clsx } from 'clsx';
import { ArrowRight } from 'lucide-react';
import { useId } from 'react';
import { dictionary } from '@/dictionary/dictionary';
import { isFunc } from '@/utils/is-func';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import { Button } from '../../../button/Button';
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
    const { label = dictionary('table.view'), cellAttributes } = rowActionConfig;
    const actionId = useId();

    const { className, ...attributes } =
        (isFunc(cellAttributes) ? cellAttributes({ row, rowIndex }) : cellAttributes) ?? {};

    function addOwnProps<P extends { id?: string; className?: string }>(actionProps: P) {
        const { id = actionId, className: actionClassName } = actionProps;

        return {
            ...actionProps,
            id,
            variant: 'tertiary',
            iconOnly: true,
            icon: <ArrowRight />,
            className: clsx(css.action, actionClassName),
            'aria-label': label,
            // Its own id stands for its aria-label, so the name is the label plus the row's name.
            'aria-labelledby': `${id} ${rowNameIds}`,
        } as const;
    }

    return (
        <td
            role="cell"
            className={clsx(css.cell, resolveStateClassName({ className, state: { row, rowIndex } }))}
            {...attributes}
        >
            {rowActionConfig.type === 'button' ? (
                <Button
                    {...addOwnProps(
                        isFunc(rowActionConfig.props)
                            ? rowActionConfig.props({ row, rowIndex })
                            : rowActionConfig.props,
                    )}
                />
            ) : (
                <Link
                    {...addOwnProps(
                        isFunc(rowActionConfig.props)
                            ? rowActionConfig.props({ row, rowIndex })
                            : rowActionConfig.props,
                    )}
                />
            )}
        </td>
    );
}
