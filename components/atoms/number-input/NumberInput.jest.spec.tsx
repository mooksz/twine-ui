// Generated from NumberInput.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { NumberField } from '@base-ui/react/number-field';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { type ComponentProps, createRef } from 'react';
import { Field } from '@base-ui/react/field';
import { runAxe } from '@/utils/run-axe';
import { getDictionary } from '@/utils/get-dictionary';
import { NumberInput } from './NumberInput';

const { t } = getDictionary();

jest.mock('../../../hooks/use-locale/use-locale', () => ({ __esModule: true, useLocale: () => 'de' }));
// There are no German texts.
jest.mock('../../../hooks/use-dictionary/use-dictionary', () => ({
    __esModule: true,
    useDictionary: () => getDictionary('en'),
}));

const LABEL = 'Quantity';
const INPUT_ID = 'quantity';
const HINT = 'At most ten.';

function pickDisabledClassName(state: NumberField.Root.State) {
    return state.disabled ? 'disabled-number-input' : undefined;
}

function renderNumberInput(props: ComponentProps<typeof NumberInput> = {}) {
    return render(
        <>
            <label htmlFor={INPUT_ID}>{LABEL}</label>
            <NumberInput id={INPUT_ID} {...props} />
        </>,
    );
}

describe('NumberInput', () => {
    it('takes a typed number', async () => {
        const user = userEvent.setup();
        renderNumberInput();

        const input = screen.getByRole('textbox', { name: LABEL });

        await user.type(input, '42');

        expect(input).toHaveValue('42');
    });

    it("writes its number in the site's language", () => {
        renderNumberInput({ defaultValue: 1234 });

        const input = screen.getByRole('textbox', { name: LABEL });

        expect(input).toHaveValue('1.234');
    });

    it('writes its number in its own locale', () => {
        renderNumberInput({ defaultValue: 1234, locale: 'en' });

        const input = screen.getByRole('textbox', { name: LABEL });

        expect(input).toHaveValue('1,234');
    });

    it('clamps a typed number to min and max when it loses focus', async () => {
        const user = userEvent.setup();
        renderNumberInput({ min: 1, max: 10 });

        const input = screen.getByRole('textbox', { name: LABEL });

        await user.type(input, '42');
        await user.tab();

        expect(input).toHaveValue('10');

        await user.clear(input);
        await user.type(input, '0');
        await user.tab();

        expect(input).toHaveValue('1');
    });

    it('steps up and down by step with the arrow keys', async () => {
        const user = userEvent.setup();
        renderNumberInput({ defaultValue: 4, step: 2 });

        const input = screen.getByRole('textbox', { name: LABEL });

        await user.click(input);
        await user.keyboard('{ArrowUp}');

        expect(input).toHaveValue('6');

        await user.keyboard('{ArrowDown}{ArrowDown}');

        expect(input).toHaveValue('2');
    });

    it('stops the arrow keys at min and max', async () => {
        const user = userEvent.setup();
        renderNumberInput({ defaultValue: 2, min: 1, max: 3 });

        const input = screen.getByRole('textbox', { name: LABEL });

        await user.click(input);
        await user.keyboard('{ArrowUp}{ArrowUp}{ArrowUp}');

        expect(input).toHaveValue('3');

        await user.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}');

        expect(input).toHaveValue('1');
    });

    it('steps down and up with the buttons', async () => {
        const user = userEvent.setup();
        renderNumberInput({ defaultValue: 4 });

        const input = screen.getByRole('textbox', { name: LABEL });
        const decrementButton = screen.getByRole('button', { name: t('numberInput.decrement') });
        const incrementButton = screen.getByRole('button', { name: t('numberInput.increment') });

        await user.click(decrementButton);

        expect(input).toHaveValue('3');

        await user.click(incrementButton);
        await user.click(incrementButton);

        expect(input).toHaveValue('5');
    });

    it('disables the button that would pass min or max', async () => {
        const user = userEvent.setup();
        renderNumberInput({ defaultValue: 2, min: 1, max: 2 });

        const input = screen.getByRole('textbox', { name: LABEL });
        const decrementButton = screen.getByRole('button', { name: t('numberInput.decrement') });
        const incrementButton = screen.getByRole('button', { name: t('numberInput.increment') });

        expect(incrementButton).toBeDisabled();
        expect(decrementButton).toBeEnabled();

        await user.click(decrementButton);

        expect(input).toHaveValue('1');
        expect(decrementButton).toBeDisabled();
        expect(incrementButton).toBeEnabled();
    });

    it('reports the new number to onValueChange', async () => {
        const user = userEvent.setup();
        const onValueChange = jest.fn();
        renderNumberInput({ defaultValue: 4, onValueChange });

        const incrementButton = screen.getByRole('button', { name: t('numberInput.increment') });

        await user.click(incrementButton);

        expect(onValueChange).toHaveBeenLastCalledWith(5, expect.anything());
    });

    it('disables the input and both buttons with disabled', () => {
        renderNumberInput({ defaultValue: 4, disabled: true });

        const input = screen.getByRole('textbox', { name: LABEL });
        const decrementButton = screen.getByRole('button', { name: t('numberInput.decrement') });
        const incrementButton = screen.getByRole('button', { name: t('numberInput.increment') });

        expect(input).toBeDisabled();
        expect(decrementButton).toBeDisabled();
        expect(incrementButton).toBeDisabled();
    });

    it('is named and described by its own aria props', () => {
        render(
            <>
                <p id="own-label">{LABEL}</p>
                <p id="hint">{HINT}</p>
                <NumberInput aria-labelledby="own-label" aria-describedby="hint" />
            </>,
        );

        const input = screen.getByRole('textbox');

        expect(input).toHaveAccessibleName(LABEL);
        expect(input).toHaveAccessibleDescription(HINT);
    });

    it('is named by its own aria-label', () => {
        render(<NumberInput aria-label={LABEL} />);

        const input = screen.getByRole('textbox');

        expect(input).toHaveAccessibleName(LABEL);
    });

    it('is invalid with its own aria-invalid', () => {
        render(<NumberInput aria-invalid />);

        const input = screen.getByRole('textbox');

        expect(input).toHaveAttribute('aria-invalid', 'true');
    });

    it('adds its className to the root', () => {
        renderNumberInput({ className: 'custom-number-input' });

        const group = screen.getByRole('group');
        const root = group.parentElement;

        expect(root).toHaveClass('custom-number-input');
    });

    it('adds the class from a className callback to the root only while disabled', () => {
        const { rerender } = renderNumberInput({
            className: pickDisabledClassName,
        });

        const group = screen.getByRole('group');
        const root = group.parentElement;

        expect(root).not.toHaveClass('disabled-number-input');

        rerender(
            <>
                <label htmlFor={INPUT_ID}>{LABEL}</label>
                <NumberInput id={INPUT_ID} disabled className={pickDisabledClassName} />
            </>,
        );

        expect(root).toHaveClass('disabled-number-input');
    });

    it('names the buttons with decrementLabel and incrementLabel', () => {
        renderNumberInput({ decrementLabel: 'Fewer', incrementLabel: 'More' });

        const decrementButton = screen.getByRole('button', { name: 'Fewer' });
        const incrementButton = screen.getByRole('button', { name: 'More' });

        expect(decrementButton).toBeInTheDocument();
        expect(incrementButton).toBeInTheDocument();
    });

    it('submits nothing while disabled', () => {
        render(
            <form aria-label="Order">
                <NumberInput name="field" defaultValue={4} disabled />
            </form>,
        );

        const form = screen.getByRole<HTMLFormElement>('form');

        expect([...new FormData(form)]).toEqual([]);
    });

    it('blocks its form while required and empty', () => {
        render(
            <form aria-label="Order">
                <NumberInput name="field" required />
            </form>,
        );

        const form = screen.getByRole<HTMLFormElement>('form');

        expect(form.checkValidity()).toBe(false);
    });

    it('leaves a disabled, required one out of form validation', () => {
        render(
            <form aria-label="Order">
                <NumberInput name="field" required disabled />
            </form>,
        );

        const form = screen.getByRole<HTMLFormElement>('form');

        expect(form.checkValidity()).toBe(true);
    });

    it('puts its own id on the input', () => {
        render(<NumberInput id="own-id" />);

        const input = screen.getByRole('textbox');

        expect(input).toHaveAttribute('id', 'own-id');
    });

    it('points its ref at the input', () => {
        const ref = createRef<HTMLInputElement>();
        render(<NumberInput ref={ref} />);

        const input = screen.getByRole('textbox');

        expect(ref.current).toBe(input);
    });

    it('calls its own onFocus and onBlur', async () => {
        const user = userEvent.setup();
        const onFocus = jest.fn();
        const onBlur = jest.fn();
        render(<NumberInput onFocus={onFocus} onBlur={onBlur} />);

        await user.tab();
        await user.tab();

        expect(onFocus).toHaveBeenCalledTimes(1);
        expect(onBlur).toHaveBeenCalledTimes(1);
    });

    it('has no accessibility violations', async () => {
        render(
            <>
                <NumberInput aria-label={LABEL} />
                <NumberInput aria-label={LABEL} disabled />
                <Field.Root invalid>
                    <NumberInput aria-label={LABEL} />
                </Field.Root>
            </>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
