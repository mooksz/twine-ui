// Generated from ColGroup.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render } from '@testing-library/react';
import { ColGroup } from './ColGroup';
import css from './ColGroup.module.scss';

type Person = { id: number; name: string; age: number };

describe('ColGroup', () => {
    it('gives each column its width', () => {
        const { container } = render(
            <table>
                <ColGroup<Person>
                    columns={[
                        { label: 'Name', width: '30%', cellRenderer: ({ row }) => row.name },
                        { label: 'Age', cellRenderer: ({ row }) => row.age },
                    ]}
                />
            </table>,
        );

        const [nameColumn, ageColumn] = container.querySelectorAll('col');

        expect(nameColumn).toHaveStyle({ width: '30%' });
        expect(ageColumn).not.toHaveAttribute('style');
    });

    it('starts with a column for the checkboxes when the rows are selectable', () => {
        const { container } = render(
            <table>
                <ColGroup<Person>
                    isSelectable
                    columns={[{ label: 'Name', width: '30%', cellRenderer: ({ row }) => row.name }]}
                />
            </table>,
        );

        const [checkboxColumn, nameColumn] = container.querySelectorAll('col');

        expect(checkboxColumn).toHaveClass(css['checkbox-column']);
        expect(nameColumn).toHaveStyle({ width: '30%' });
    });

    it('ends with a column for the buttons when the rows can open', () => {
        const { container } = render(
            <table>
                <ColGroup<Person>
                    isCollapsible
                    columns={[{ label: 'Name', width: '30%', cellRenderer: ({ row }) => row.name }]}
                />
            </table>,
        );

        const [nameColumn, buttonColumn] = container.querySelectorAll('col');

        expect(nameColumn).toHaveStyle({ width: '30%' });
        expect(buttonColumn).toHaveClass(css['collapsible-button-column']);
    });
});
