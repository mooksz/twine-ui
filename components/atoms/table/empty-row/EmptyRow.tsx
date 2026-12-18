import type { ReactNode } from 'react';
import css from './EmptyRow.module.scss';

type EmptyRowProps = {
    columnCount: number;
    children: ReactNode;
};

export function EmptyRow(props: Readonly<EmptyRowProps>) {
    const { columnCount, children } = props;

    return (
        <tr>
            <td colSpan={columnCount} className={css.cell}>
                {children}
            </td>
        </tr>
    );
}
