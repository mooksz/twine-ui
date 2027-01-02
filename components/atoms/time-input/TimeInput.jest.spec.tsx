// Generated from TimeInput.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Field } from '@base-ui/react/field';
import { runAxe } from '@/utils/run-axe';
import { DICTIONARIES } from '@/dictionary/dictionaries';
import { TimeInput } from './TimeInput';

const { t } = DICTIONARIES.en;

const PLACEHOLDER = 'Choose a time';

function getOptionNames(options: HTMLElement[]) {
    return options.map(option => option.textContent);
}

describe('TimeInput', () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('shows the dictionary placeholder without one of its own', () => {
        render(<TimeInput />);

        const trigger = screen.getByRole('combobox');

        expect(trigger).toHaveTextContent(t('timeInput.placeholder'));
    });

    it('shows its own placeholder over the dictionary one', () => {
        render(<TimeInput placeholder={PLACEHOLDER} />);

        const trigger = screen.getByRole('combobox');

        expect(trigger).toHaveTextContent(PLACEHOLDER);
    });

    it('offers a slot every step from min up to and including max', async () => {
        const user = userEvent.setup();
        render(<TimeInput placeholder={PLACEHOLDER} min="09:00" max="11:00" step={30} />);

        const trigger = screen.getByRole('combobox');
        await user.click(trigger);
        const options = await screen.findAllByRole('option');

        expect(getOptionNames(options)).toEqual(['09:00', '09:30', '10:00', '10:30', '11:00']);
    });

    it('stops at the last slot before max when the steps skip it', async () => {
        const user = userEvent.setup();
        render(<TimeInput placeholder={PLACEHOLDER} min="09:00" max="10:00" step={45} />);

        const trigger = screen.getByRole('combobox');
        await user.click(trigger);
        const options = await screen.findAllByRole('option');

        expect(getOptionNames(options)).toEqual(['09:00', '09:45']);
    });

    it('offers a slot every 30 minutes of the day by default', async () => {
        const user = userEvent.setup();
        render(<TimeInput placeholder={PLACEHOLDER} />);

        const trigger = screen.getByRole('combobox');
        await user.click(trigger);
        const options = await screen.findAllByRole('option');

        expect(options).toHaveLength(48);
    });

    it('starts the day at 00:00 and ends it at 23:30 by default', async () => {
        const user = userEvent.setup();
        render(<TimeInput placeholder={PLACEHOLDER} />);

        const trigger = screen.getByRole('combobox');
        await user.click(trigger);
        const options = await screen.findAllByRole('option');
        const optionNames = getOptionNames(options);

        expect([optionNames.at(0), optionNames.at(-1)]).toEqual(['00:00', '23:30']);
    });

    it('sets the chosen time as HH:mm', async () => {
        const user = userEvent.setup();
        const onValueChange = jest.fn();
        render(<TimeInput placeholder={PLACEHOLDER} min="09:00" max="11:00" step={30} onValueChange={onValueChange} />);

        const trigger = screen.getByRole('combobox');
        await user.click(trigger);
        const option = await screen.findByRole('option', { name: '10:30' });
        await user.click(option);

        expect(onValueChange).toHaveBeenCalledTimes(1);
        expect(onValueChange).toHaveBeenCalledWith('10:30');
    });

    it('submits the time under its name', () => {
        render(
            <form aria-label="Event">
                <TimeInput name="time" min="09:00" max="11:00" step={30} defaultValue="10:00" />
            </form>,
        );

        const form = screen.getByRole<HTMLFormElement>('form', { name: 'Event' });
        const formData = new FormData(form);

        expect(formData.get('time')).toBe('10:00');
    });

    it.each([0, -30])('throws for a step of %i', step => {
        // React logs the error it rethrows; keep the test output clean.
        jest.spyOn(console, 'error').mockImplementation(() => {});

        const renderTimeInput = () => render(<TimeInput placeholder={PLACEHOLDER} step={step} />);

        expect(renderTimeInput).toThrow('A TimeInput needs a step of at least 1 minute.');
    });

    it('shows the clock icon', () => {
        render(<TimeInput placeholder={PLACEHOLDER} />);

        const trigger = screen.getByRole('combobox');
        const icon = trigger.querySelector('svg');

        expect(icon).toHaveClass('lucide-clock');
    });

    describe('in a clickable parent', () => {
        it("doesn't pass a click on the disabled control to a parent's listener", async () => {
            const user = userEvent.setup();
            const onClickCard = jest.fn();
            render(
                <section aria-label="Card">
                    <TimeInput placeholder={PLACEHOLDER} disabled />
                </section>,
            );

            const card = screen.getByRole('region', { name: 'Card' });
            card.addEventListener('click', onClickCard);
            const trigger = screen.getByRole('combobox');
            const control = trigger.parentElement as HTMLElement;
            await user.click(control);

            expect(onClickCard).not.toHaveBeenCalled();
        });

        it("doesn't pass a mousedown on the disabled control to a parent's listener", async () => {
            const user = userEvent.setup();
            const onMouseDownCard = jest.fn();
            render(
                <section aria-label="Card">
                    <TimeInput placeholder={PLACEHOLDER} disabled />
                </section>,
            );

            const card = screen.getByRole('region', { name: 'Card' });
            card.addEventListener('mousedown', onMouseDownCard);
            const trigger = screen.getByRole('combobox');
            const control = trigger.parentElement as HTMLElement;
            await user.click(control);

            expect(onMouseDownCard).not.toHaveBeenCalled();
        });

        it("passes a pointerdown on the disabled control to a parent's listener, like a native disabled button", async () => {
            const user = userEvent.setup();
            const onPointerDownCard = jest.fn();
            render(
                <section aria-label="Card">
                    <TimeInput placeholder={PLACEHOLDER} disabled />
                </section>,
            );

            const card = screen.getByRole('region', { name: 'Card' });
            card.addEventListener('pointerdown', onPointerDownCard);
            const trigger = screen.getByRole('combobox');
            const control = trigger.parentElement as HTMLElement;
            await user.click(control);

            expect(onPointerDownCard).toHaveBeenCalledTimes(1);
        });

        it("doesn't pass a click on the disabled control to a parent's onClick", async () => {
            const user = userEvent.setup();
            const onClickCard = jest.fn();
            render(
                <div role="presentation" onClick={onClickCard}>
                    <TimeInput placeholder={PLACEHOLDER} disabled />
                </div>,
            );

            const trigger = screen.getByRole('combobox');
            const control = trigger.parentElement as HTMLElement;
            await user.click(control);

            expect(onClickCard).not.toHaveBeenCalled();
        });

        it("doesn't pass a mousedown on the disabled control to a parent's onMouseDown", async () => {
            const user = userEvent.setup();
            const onMouseDownCard = jest.fn();
            render(
                <div role="presentation" onMouseDown={onMouseDownCard}>
                    <TimeInput placeholder={PLACEHOLDER} disabled />
                </div>,
            );

            const trigger = screen.getByRole('combobox');
            const control = trigger.parentElement as HTMLElement;
            await user.click(control);

            expect(onMouseDownCard).not.toHaveBeenCalled();
        });

        it("passes a click on the enabled trigger to a parent's listener", async () => {
            const user = userEvent.setup();
            const onClickCard = jest.fn();
            render(
                <section aria-label="Card">
                    <TimeInput placeholder={PLACEHOLDER} />
                </section>,
            );

            const card = screen.getByRole('region', { name: 'Card' });
            card.addEventListener('click', onClickCard);
            const trigger = screen.getByRole('combobox');
            await user.click(trigger);

            expect(onClickCard).toHaveBeenCalledTimes(1);
        });

        it("passes a mousedown on the enabled trigger to a parent's listener", async () => {
            const user = userEvent.setup();
            const onMouseDownCard = jest.fn();
            render(
                <section aria-label="Card">
                    <TimeInput placeholder={PLACEHOLDER} />
                </section>,
            );

            const card = screen.getByRole('region', { name: 'Card' });
            card.addEventListener('mousedown', onMouseDownCard);
            const trigger = screen.getByRole('combobox');
            await user.click(trigger);

            expect(onMouseDownCard).toHaveBeenCalledTimes(1);
        });
    });

    describe('with multiple', () => {
        it('lists the chosen times in the trigger', () => {
            render(<TimeInput multiple defaultValue={['09:00', '10:30']} />);

            const trigger = screen.getByRole('combobox');

            expect(trigger).toHaveTextContent('09:00 and 10:30');
        });

        it('counts the chosen times with showCount', () => {
            render(<TimeInput multiple showCount defaultValue={['09:00', '10:30']} />);

            const trigger = screen.getByRole('combobox');

            expect(trigger).toHaveTextContent(new RegExp(`^${t('timeInput.countLabel.plural', { count: 2 })}$`));
        });

        it('counts one chosen time in the singular with showCount', () => {
            render(<TimeInput multiple showCount defaultValue={['09:00']} />);

            const trigger = screen.getByRole('combobox');

            expect(trigger).toHaveTextContent(new RegExp(`^${t('timeInput.countLabel.singular', { count: 1 })}$`));
        });

        it('counts with its own countLabel over its default', () => {
            render(
                <TimeInput
                    multiple
                    showCount
                    countLabel={({ count }) => `${count} ${count === 1 ? 'slot' : 'slots'}`}
                    defaultValue={['09:00', '10:30']}
                />,
            );

            const trigger = screen.getByRole('combobox');

            expect(trigger).toHaveTextContent(/^2 slots$/);
        });
    });

    it('passes props on to the select', () => {
        render(<TimeInput id="own-id" aria-label="Start time" disabled />);

        const trigger = screen.getByRole('combobox', { name: 'Start time' });

        expect(trigger).toHaveAttribute('id', 'own-id');
        expect(trigger).toBeDisabled();
    });

    it('points its ref at the trigger', () => {
        const ref = createRef<HTMLButtonElement>();
        render(<TimeInput ref={ref} />);

        const trigger = screen.getByRole('combobox');

        expect(ref.current).toBe(trigger);
    });

    it('passes its data attributes on to the trigger', () => {
        render(<TimeInput data-track="order" />);

        const trigger = screen.getByRole('combobox');

        expect(trigger).toHaveAttribute('data-track', 'order');
    });

    it('has no accessibility violations', async () => {
        render(
            <>
                <TimeInput aria-label="Start time" />
                <TimeInput aria-label="Start time" disabled />
                <Field.Root invalid>
                    <TimeInput aria-label="Start time" />
                </Field.Root>
            </>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });

    it('has no accessibility violations while open', async () => {
        render(<TimeInput aria-label="Start time" defaultOpen />);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
