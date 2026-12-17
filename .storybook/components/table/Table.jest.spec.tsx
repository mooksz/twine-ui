// Generated from Table.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from '@jest/globals';
import { Table } from './Table';

describe('Table', () => {
    it('has a column header per header', () => {
        render(<Table headers={['Name', 'Value']} rows={[]} />);

        const headers = screen.getAllByRole('columnheader');

        expect(headers.map(header => header.textContent)).toEqual(['Name', 'Value']);
    });

    it('has a row per entry, with a cell per header', () => {
        render(
            <Table
                headers={['Name', 'Value']}
                rows={[
                    ['First', '1'],
                    ['Second', <code key="value">2</code>],
                ]}
            />,
        );

        const [, ...bodyRows] = screen.getAllByRole('row');
        const cells = bodyRows.map(row =>
            within(row)
                .getAllByRole('cell')
                .map(cell => cell.textContent),
        );

        expect(cells).toEqual([
            ['First', '1'],
            ['Second', '2'],
        ]);
    });
});
