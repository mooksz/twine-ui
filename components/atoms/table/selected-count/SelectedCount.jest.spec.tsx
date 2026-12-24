// Generated from SelectedCount.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { dictionary } from '@/dictionary/dictionary';
import { SelectedCount } from './SelectedCount';

type Person = { id: number; name: string };

describe('SelectedCount', () => {
    it('is a visually hidden status with the number of selected items, also without any', () => {
        render(
            <SelectedCount<Person>
                selectableConfig={{ referenceField: 'id', selectedItems: [], onSelect: jest.fn() }}
            />,
        );

        const status = screen.getByRole('status');

        expect(status).toHaveTextContent(dictionary('table.selectedCount', { count: 0 }));
        expect(status).toHaveClass('sr-only');
    });

    it('renders nothing with announceSelectedCount false', () => {
        const { container } = render(
            <SelectedCount<Person>
                selectableConfig={{
                    referenceField: 'id',
                    selectedItems: [1],
                    onSelect: jest.fn(),
                    announceSelectedCount: false,
                }}
            />,
        );

        expect(container).toBeEmptyDOMElement();
    });
});
