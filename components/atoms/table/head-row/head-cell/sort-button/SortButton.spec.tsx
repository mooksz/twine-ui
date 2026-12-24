import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SortButton } from './SortButton';

vi.mock('next/navigation', () => ({ useRouter: () => ({ replace: vi.fn() }) }));

describe('SortButton', () => {
    it('does not sort while loading, but keeps its keyboard focus', async () => {
        const user = userEvent.setup();
        const onSort = vi.fn();

        render(
            <SortButton sortKey="name" activeDirection={null} onSort={onSort} loading>
                Name
            </SortButton>,
        );

        const sortButton = screen.getByRole('button', { name: 'Name' });

        await user.tab();
        await user.click(sortButton);

        expect(sortButton).toHaveFocus();
        expect(onSort).not.toHaveBeenCalled();
    });
});
