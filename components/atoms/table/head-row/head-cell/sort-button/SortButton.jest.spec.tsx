// Generated from SortButton.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SortButton } from './SortButton';

jest.mock('next/navigation', () => ({ __esModule: true, useRouter: () => ({ replace: jest.fn() }) }));

describe('SortButton', () => {
    it('does not sort while loading, but keeps its keyboard focus', async () => {
        const user = userEvent.setup();
        const onSort = jest.fn();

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
