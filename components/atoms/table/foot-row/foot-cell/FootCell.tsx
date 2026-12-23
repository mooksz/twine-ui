import { clsx } from 'clsx';
import { isFunc } from '@/utils/is-func';
import { resolveStateProps } from '@/utils/resolve-state-props';
import type { TableFooterCell } from '../../types/table-footer-config';
import css from './FootCell.module.scss';

type FootCellProps = {
    footerCell: TableFooterCell;
    columnCount: number;
};

export function FootCell(props: Readonly<FootCellProps>) {
    const { footerCell, columnCount } = props;
    const { renderer, cellAttributes } = footerCell;
    const { className, ...attributes } = resolveStateProps({ props: cellAttributes, state: { columnCount } }) ?? {};

    return (
        <td role="cell" className={clsx(css.cell, className)} {...attributes}>
            {isFunc(renderer) ? renderer({ columnCount }) : renderer}
        </td>
    );
}
