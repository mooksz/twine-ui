// Generated from ScrollBox.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ScrollBox } from './ScrollBox';
import css from './ScrollBox.module.scss';

describe('ScrollBox', () => {
    it('shows its content in a scrolling box', () => {
        render(<ScrollBox>Long content</ScrollBox>);

        const box = screen.getByText('Long content');

        expect(box).toHaveClass(css['scroll-box']);
    });

    it('can be focused, to scroll it with the keyboard', async () => {
        const user = userEvent.setup();
        render(<ScrollBox>Long content</ScrollBox>);

        await user.tab();

        const box = screen.getByRole('region', { name: 'Scrollable content' });

        expect(box).toHaveFocus();
    });
});
