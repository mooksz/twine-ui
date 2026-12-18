import type { ReactNode } from 'react';
import css from './SpanningRow.module.scss';

type SpanningRowProps = {
    columnCount: number;
    children: ReactNode;
};

export function SpanningRow(props: Readonly<SpanningRowProps>) {
    const { columnCount, children } = props;

    return (
        <tr role="row">
            <td role="cell" colSpan={columnCount} className={css.cell}>
                {children}
            </td>
        </tr>
    );
}
