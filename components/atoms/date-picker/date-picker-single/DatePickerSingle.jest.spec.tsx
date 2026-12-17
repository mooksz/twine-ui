// Generated from DatePickerSingle.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from '@jest/globals';
import { dictionary } from '@/dictionary/dictionary';
import { DatePickerSingle } from './DatePickerSingle';

const LABEL = 'Date';
const JUNE_15_2030 = new Date(2030, 5, 15);

describe('DatePickerSingle', () => {
    it('shows the chosen date in the trigger', () => {
        render(<DatePickerSingle aria-label={LABEL} defaultValue={JUNE_15_2030} />);

        const trigger = screen.getByRole('button', { name: LABEL });

        expect(trigger).toHaveTextContent('June 15, 2030');
    });

    it('submits the chosen date under its name', () => {
        render(
            <form aria-label="Event">
                <DatePickerSingle aria-label={LABEL} name="date" defaultValue={JUNE_15_2030} />
            </form>,
        );

        const form = screen.getByRole<HTMLFormElement>('form', { name: 'Event' });
        const formData = new FormData(form);

        expect([...formData]).toEqual([['date', '2030-06-15']]);
    });

    it('is clearable by default', () => {
        render(<DatePickerSingle aria-label={LABEL} defaultValue={JUNE_15_2030} />);

        const clearButton = screen.queryByRole('button', { name: dictionary('clearButton.label') });

        expect(clearButton).toBeInTheDocument();
    });

    it('starts closed by default', () => {
        render(<DatePickerSingle aria-label={LABEL} />);

        const calendar = screen.queryByRole('grid');

        expect(calendar).not.toBeInTheDocument();
    });

    it('passes the remaining props to the trigger', () => {
        render(<DatePickerSingle aria-label={LABEL} className="extra" />);

        const trigger = screen.getByRole('button', { name: LABEL });

        expect(trigger).toHaveClass('extra');
    });
});
