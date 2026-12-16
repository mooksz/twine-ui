import type { ReactNode } from 'react';

import css from './Table.module.scss';

type TableProps = {
    headers: readonly string[];
    /** A row per entry, with a cell per header. */
    rows: readonly (readonly ReactNode[])[];
};

/** A table for docs pages. */
export function Table(props: Readonly<TableProps>) {
    const { headers, rows } = props;

    return (
        <table className={css.table}>
            <thead>
                <tr>
                    {headers.map(header => (
                        <th key={header} className={css.cell}>
                            {header}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {rows.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                        {row.map((cell, cellIndex) => (
                            <td key={cellIndex} className={css.cell}>
                                {cell}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
