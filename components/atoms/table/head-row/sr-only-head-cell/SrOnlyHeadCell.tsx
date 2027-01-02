import { clsx } from 'clsx';
import type { ReactNode } from 'react';
import type { TableHeaderCellAttributes } from '../../types/table-column';
import css from './SrOnlyHeadCell.module.scss';

type SrOnlyHeadCellProps = {
    header: ReactNode;
    attributes?: TableHeaderCellAttributes;
};

/** The header of a column without a visible one, like the column of the collapsible buttons. */
export function SrOnlyHeadCell(props: Readonly<SrOnlyHeadCellProps>) {
    const { header, attributes } = props;
    const { className, ...cellAttributes } = attributes ?? {};

    return (
        <th role="columnheader" scope="col" className={clsx(css.cell, className)} {...cellAttributes}>
            <span className="sr-only">{header}</span>
        </th>
    );
}
