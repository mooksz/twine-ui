// Generated from DatePickerMultiple.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { DICTIONARIES } from '@/dictionary/dictionaries';
import { DatePickerMultiple } from './DatePickerMultiple';

const { t } = DICTIONARIES.en;

const LABEL = 'Dates';
const JUNE_10_2030 = new Date(2030, 5, 10);
const JUNE_20_2030 = new Date(2030, 5, 20);

describe('DatePickerMultiple', () => {
    it('lists the chosen dates in the trigger', () => {
        render(<DatePickerMultiple mode="multiple" aria-label={LABEL} defaultValue={[JUNE_10_2030, JUNE_20_2030]} />);

        const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });

        expect(trigger).toHaveTextContent('June 10, 2030 and June 20, 2030');
    });

    it('counts with the dictionary countLabel by default', () => {
        render(
            <DatePickerMultiple
                mode="multiple"
                showCount
                aria-label={LABEL}
                defaultValue={[JUNE_10_2030, JUNE_20_2030]}
            />,
        );

        const trigger = screen.getByRole('button', { name: new RegExp(LABEL) });

        expect(trigger).toHaveTextContent(new RegExp(`^${t('datePicker.countLabel.plural', { count: 2 })}$`));
    });

    it('submits each chosen date under its name', () => {
        render(
            <form aria-label="Event">
                <DatePickerMultiple
                    mode="multiple"
                    aria-label={LABEL}
                    name="date"
                    defaultValue={[JUNE_10_2030, JUNE_20_2030]}
                />
            </form>,
        );

        const form = screen.getByRole<HTMLFormElement>('form', { name: 'Event' });
        const formData = new FormData(form);

        expect([...formData]).toEqual([
            ['date', '2030-06-10'],
            ['date', '2030-06-20'],
        ]);
    });

    it('is clearable by default', () => {
        render(<DatePickerMultiple mode="multiple" aria-label={LABEL} defaultValue={[JUNE_10_2030]} />);

        const clearButton = screen.queryByRole('button', { name: t('clearButton.label') });

        expect(clearButton).toBeInTheDocument();
    });

    it('passes the remaining props to the trigger', () => {
        render(<DatePickerMultiple mode="multiple" aria-label={LABEL} className="extra" />);

        const trigger = screen.getByRole('button', { name: LABEL });

        expect(trigger).toHaveClass('extra');
    });
});
