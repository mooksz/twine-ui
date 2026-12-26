'use client';

import { type ReactNode, useLayoutEffect, useRef } from 'react';
import css from './SpanningRow.module.scss';

type SpanningRowProps = {
    columnCount: number;
    children: ReactNode;
};

/** Moves the focus to the table when this row is removed with the focus inside it, e.g. on a "Try again" button. */
export function SpanningRow(props: Readonly<SpanningRowProps>) {
    const { columnCount, children } = props;
    const rowRef = useRef<HTMLTableRowElement>(null);

    // The cleanup of a layout effect runs while the row is still in the page, so the focus is still inside it.
    useLayoutEffect(() => {
        const row = rowRef.current;

        return () => {
            if (row?.contains(document.activeElement)) row.closest('table')?.focus({ preventScroll: true });
        };
    }, []);

    return (
        <tr ref={rowRef} role="row">
            <td role="cell" colSpan={columnCount} className={css.cell}>
                {children}
            </td>
        </tr>
    );
}
