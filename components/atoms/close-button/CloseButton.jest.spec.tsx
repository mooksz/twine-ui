// Generated from CloseButton.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { runAxe } from '@/utils/run-axe';
import { DICTIONARIES } from '@/dictionary/dictionaries';
import { CloseButton } from './CloseButton';
import css from './CloseButton.module.scss';

const { t } = DICTIONARIES.en;

describe('CloseButton', () => {
    it('renders a button named by the dictionary', () => {
        render(<CloseButton />);

        const closeButton = screen.getByRole('button', { name: t('closeButton.label') });

        expect(closeButton).toHaveAttribute('type', 'button');
    });

    it('calls onClick when clicked', async () => {
        const user = userEvent.setup();
        const onClick = jest.fn();
        render(<CloseButton onClick={onClick} />);

        const closeButton = screen.getByRole('button', { name: t('closeButton.label') });

        await user.click(closeButton);

        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('passes its props on to the button', () => {
        render(<CloseButton id="close-message" className="extra" />);

        const closeButton = screen.getByRole('button', { name: t('closeButton.label') });

        expect(closeButton).toHaveAttribute('id', 'close-message');
        expect(closeButton).toHaveClass(css['close-button'], 'extra');
    });

    it('is named by its aria-label', () => {
        render(<CloseButton aria-label="Close message" />);

        const closeButton = screen.queryByRole('button', { name: 'Close message' });

        expect(closeButton).toBeInTheDocument();
    });

    it('has no accessibility violations', async () => {
        render(<CloseButton />);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
