// Generated from DatePickerRange.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from '@jest/globals';
import { dictionary } from '@/dictionary/dictionary';
import { DatePickerRange } from './DatePickerRange';

const LABEL = 'Period';
const JUNE_10_2030 = new Date(2030, 5, 10);
const JUNE_20_2030 = new Date(2030, 5, 20);

describe('DatePickerRange', () => {
    it('shows the range in the trigger', () => {
        render(
            <DatePickerRange mode="range" aria-label={LABEL} defaultValue={{ from: JUNE_10_2030, to: JUNE_20_2030 }} />,
        );

        const trigger = screen.getByRole('button', { name: LABEL });

        expect(trigger).toHaveTextContent('June 10 – 20, 2030');
    });

    it('submits the start and end under its name with -from and -to', () => {
        render(
            <form aria-label="Event">
                <DatePickerRange
                    mode="range"
                    aria-label={LABEL}
                    name="date"
                    defaultValue={{ from: JUNE_10_2030, to: JUNE_20_2030 }}
                />
            </form>,
        );

        const form = screen.getByRole<HTMLFormElement>('form', { name: 'Event' });
        const formData = new FormData(form);

        expect([...formData]).toEqual([
            ['date-from', '2030-06-10'],
            ['date-to', '2030-06-20'],
        ]);
    });

    it('is clearable by default', () => {
        render(<DatePickerRange mode="range" aria-label={LABEL} defaultValue={{ from: JUNE_10_2030 }} />);

        const clearButton = screen.queryByRole('button', { name: dictionary('clearButton.label') });

        expect(clearButton).toBeInTheDocument();
    });

    it('passes the remaining props to the trigger', () => {
        render(<DatePickerRange mode="range" aria-label={LABEL} className="extra" />);

        const trigger = screen.getByRole('button', { name: LABEL });

        expect(trigger).toHaveClass('extra');
    });
});
