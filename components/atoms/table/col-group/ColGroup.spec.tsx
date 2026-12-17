import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ColGroup } from './ColGroup';

type Person = { id: number; name: string; age: number };

describe('ColGroup', () => {
    it('gives each column its width', () => {
        const { container } = render(
            <table>
                <ColGroup<Person>
                    columns={[
                        { label: 'Name', width: '30%', cellRenderer: person => person.name },
                        { label: 'Age', cellRenderer: person => person.age },
                    ]}
                />
            </table>,
        );

        const [nameColumn, ageColumn] = container.querySelectorAll('col');

        expect(nameColumn).toHaveStyle({ width: '30%' });
        expect(ageColumn).not.toHaveAttribute('style');
    });
});
