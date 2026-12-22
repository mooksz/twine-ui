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

    const ownAttributes = {
        variant: 'tertiary',
        iconOnly: true,
        icon: <ArrowRight />,
        'aria-label': label,
    } as const;

    // Its own id stands for its aria-label, so the name is the label plus the row's name.
    const getLabelledBy = (id: string) => `${id} ${rowNameIds}`;

    function renderButton(config: Extract<TableRowActionConfig<R>, { type: 'button' }>) {
        const { buttonAttributes } = config;
        const {
            id = actionId,
            className: buttonClassName,
            ...rest
        } = isFunc(buttonAttributes) ? buttonAttributes({ row, rowIndex }) : buttonAttributes;

        return (
            <Button
                {...ownAttributes}
                id={id}
                // Only a function when the consumer passes one: a Server Component can't pass a function on to Button.
                className={
                    isFunc(buttonClassName)
                        ? state => clsx(css.action, buttonClassName(state))
                        : clsx(css.action, buttonClassName)
                }
                aria-labelledby={getLabelledBy(id)}
                {...rest}
            />
        );
    }

    function renderLink(config: Exclude<TableRowActionConfig<R>, { type: 'button' }>) {
        const { linkAttributes } = config;
        const {
            id = actionId,
            className: linkClassName,
            ...rest
        } = isFunc(linkAttributes) ? linkAttributes({ row, rowIndex }) : linkAttributes;

        return (
            <Link
                {...ownAttributes}
                id={id}
                className={clsx(css.action, linkClassName)}
                aria-labelledby={getLabelledBy(id)}
                {...rest}
            />
        );
    }

    return (
        <td
            role="cell"
            className={clsx(css.cell, resolveStateClassName({ className, state: { row, rowIndex } }))}
            {...attributes}
        >
            {rowActionConfig.type === 'button' ? renderButton(rowActionConfig) : renderLink(rowActionConfig)}
        </td>
    );
}
