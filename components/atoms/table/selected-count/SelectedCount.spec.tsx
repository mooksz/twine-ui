import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { dictionary } from '@/dictionary/dictionary';
import { SelectedCount } from './SelectedCount';

type Person = { id: number; name: string };

describe('SelectedCount', () => {
    it('is a visually hidden status with the number of selected items, also without any', () => {
        render(
            <SelectedCount<Person> selectableConfig={{ referenceField: 'id', selectedItems: [], onSelect: vi.fn() }} />,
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
                    onSelect: vi.fn(),
                    announceSelectedCount: false,
                }}
            />,
        );

        expect(container).toBeEmptyDOMElement();
    });
});
