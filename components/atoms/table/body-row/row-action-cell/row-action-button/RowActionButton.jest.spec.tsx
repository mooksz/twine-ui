// Generated from RowActionButton.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RowActionButton } from './RowActionButton';
import css from './RowActionButton.module.scss';

describe('RowActionButton', () => {
    it('is named by its label plus the elements that name the row', () => {
        render(
            <>
                <span id="jane-name">Jane Doe</span>
                <RowActionButton label="Open" rowNameIds="jane-name" attributes={{}} />
            </>,
        );

        const button = screen.getByRole('button', { name: 'Open Jane Doe' });

        expect(button).toHaveAttribute('data-row-action');
    });

    it('keeps its name and its own class next to the id and className in attributes', () => {
        render(
            <>
                <span id="jane-name">Jane Doe</span>
                <RowActionButton
                    label="Open"
                    rowNameIds="jane-name"
                    attributes={{ id: 'jane-button', className: 'extra' }}
                />
            </>,
        );

        const button = screen.getByRole('button', { name: 'Open Jane Doe' });

        expect(button).toHaveAttribute('id', 'jane-button');
        expect(button).toHaveClass(css.action, 'extra');
    });

    it("takes a className function of the button's state", () => {
        render(
            <RowActionButton
                label="Open"
                rowNameIds="jane-name"
                attributes={{ disabled: true, className: ({ disabled }) => (disabled ? 'off' : 'on') }}
            />,
        );

        const button = screen.getByRole('button');

        expect(button).toHaveClass(css.action, 'off');
    });

    it('calls its onClick', async () => {
        const user = userEvent.setup();
        const onClick = jest.fn();

        render(<RowActionButton label="Open" rowNameIds="jane-name" attributes={{ onClick }} />);

        const button = screen.getByRole('button');

        await user.click(button);

        expect(onClick).toHaveBeenCalledTimes(1);
    });
});
