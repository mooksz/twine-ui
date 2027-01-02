// Generated from ClearButton.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { runAxe } from '@/utils/run-axe';
import { DICTIONARIES } from '@/dictionary/dictionaries';
import { ClearButton } from './ClearButton';
import css from './ClearButton.module.scss';

const { t } = DICTIONARIES.en;

describe('ClearButton', () => {
    it('renders a button named by the dictionary', () => {
        render(<ClearButton />);

        const clearButton = screen.getByRole('button', { name: t('clearButton.label') });

        expect(clearButton).toHaveAttribute('type', 'button');
    });

    it('is named by its aria-label', () => {
        render(<ClearButton aria-label="Clear the date" />);

        const clearButton = screen.queryByRole('button', { name: 'Clear the date' });

        expect(clearButton).toBeInTheDocument();
    });

    it('calls onClick when clicked', async () => {
        const user = userEvent.setup();
        const onClick = jest.fn();
        render(<ClearButton onClick={onClick} />);

        const clearButton = screen.getByRole('button', { name: t('clearButton.label') });
        await user.click(clearButton);

        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('adds its className to its own class', () => {
        render(<ClearButton className="extra" />);

        const clearButton = screen.getByRole('button', { name: t('clearButton.label') });

        expect(clearButton).toHaveClass(css['clear-button'], 'extra');
    });

    it('hides its icon from screen readers', () => {
        render(<ClearButton />);

        const clearButton = screen.getByRole('button', { name: t('clearButton.label') });
        const icon = clearButton.querySelector('svg');

        expect(icon).toHaveAttribute('aria-hidden', 'true');
    });

    it('has no accessibility violations', async () => {
        render(<ClearButton />);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
