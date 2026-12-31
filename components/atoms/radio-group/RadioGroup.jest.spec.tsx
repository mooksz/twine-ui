// Generated from RadioGroup.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { Field } from '@base-ui/react/field';
import { act, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import userEvent from '@testing-library/user-event';
import { runAxe } from '@/utils/run-axe';
import { RadioGroup } from './RadioGroup';
import css from './RadioGroup.module.scss';
import { Button } from '../button/Button';
import { Form } from '../form/Form';
import labelCss from '@/components/atoms/label/Label.module.scss';

const LEGEND = 'Delivery';
const DESCRIPTION = 'Choose how we send your order.';
const ERROR = 'Choose a delivery option.';
const SUBMIT = 'Send';
const OPTIONS = [
    { value: 'standard', label: 'Standard' },
    { value: 'express', label: 'Express' },
    { value: 'pickup', label: 'Pick up in store' },
];

function pickInvalidClassName(state: Field.Root.State) {
    return state.valid === false ? 'invalid-group' : undefined;
}

describe('RadioGroup', () => {
    it('is a radio group named by its legend and described by its description', () => {
        render(<RadioGroup legend={LEGEND} required description={DESCRIPTION} options={OPTIONS} />);

        const group = screen.getByRole('radiogroup', { name: LEGEND });

        expect(group).toHaveAccessibleDescription(DESCRIPTION);
    });

    it("doesn't submit a required radio group's Form with no option chosen, and shows the browser's message", async () => {
        const user = userEvent.setup();
        const onFormSubmit = jest.fn();
        render(
            <Form onFormSubmit={onFormSubmit}>
                <RadioGroup legend={LEGEND} required name="delivery" options={OPTIONS} />
                <Button type="submit">{SUBMIT}</Button>
            </Form>,
        );

        const submitButton = screen.getByRole('button', { name: SUBMIT });
        const group = screen.getByRole('radiogroup', { name: LEGEND });
        const standardRadio = screen.getByRole('radio', { name: 'Standard' });

        await user.click(submitButton);

        expect(onFormSubmit).not.toHaveBeenCalled();
        expect(standardRadio).toHaveAttribute('aria-invalid', 'true');
        expect(standardRadio).toHaveAttribute('data-invalid');
        expect(group).toHaveAccessibleDescription();
    });

    it('submits its Form with no option chosen without required', async () => {
        const user = userEvent.setup();
        const onFormSubmit = jest.fn();
        render(
            <Form onFormSubmit={onFormSubmit}>
                <RadioGroup legend={LEGEND} name="delivery" options={OPTIONS} />
                <Button type="submit">{SUBMIT}</Button>
            </Form>,
        );

        const submitButton = screen.getByRole('button', { name: SUBMIT });

        await user.click(submitButton);

        expect(onFormSubmit).toHaveBeenCalledTimes(1);
    });

    it('selects an option when it or its label is clicked', async () => {
        const user = userEvent.setup();
        render(<RadioGroup legend={LEGEND} required options={OPTIONS} />);

        const standardRadio = screen.getByRole('radio', { name: 'Standard' });
        const expressRadio = screen.getByRole('radio', { name: 'Express' });
        const expressLabel = screen.getByText('Express');

        await user.click(standardRadio);

        expect(standardRadio).toBeChecked();

        await user.click(expressLabel);

        expect(expressRadio).toBeChecked();
        expect(standardRadio).not.toBeChecked();
    });

    it('moves and selects with the arrow keys', async () => {
        const user = userEvent.setup();
        render(<RadioGroup legend={LEGEND} required options={OPTIONS} defaultValue="standard" />);

        const standardRadio = screen.getByRole('radio', { name: 'Standard' });
        const expressRadio = screen.getByRole('radio', { name: 'Express' });

        await user.click(standardRadio);
        await user.keyboard('{ArrowDown}');

        expect(expressRadio).toHaveFocus();
        expect(expressRadio).toBeChecked();

        await user.keyboard('{ArrowUp}');

        expect(standardRadio).toHaveFocus();
        expect(standardRadio).toBeChecked();
    });

    it('enters and leaves with Tab in one step', async () => {
        const user = userEvent.setup();
        render(
            <>
                <RadioGroup legend={LEGEND} required options={OPTIONS} defaultValue="express" />
                <Button>{SUBMIT}</Button>
            </>,
        );

        const expressRadio = screen.getByRole('radio', { name: 'Express' });
        const submitButton = screen.getByRole('button', { name: SUBMIT });

        await user.tab();

        expect(expressRadio).toHaveFocus();

        await user.tab();

        expect(submitButton).toHaveFocus();
    });

    it('skips a disabled option with the arrow keys', async () => {
        const user = userEvent.setup();
        const options = [OPTIONS[0], { ...OPTIONS[1], disabled: true }, OPTIONS[2]];
        render(<RadioGroup legend={LEGEND} required options={options} defaultValue="standard" />);

        const standardRadio = screen.getByRole('radio', { name: 'Standard' });
        const pickupRadio = screen.getByRole('radio', { name: 'Pick up in store' });

        await user.click(standardRadio);
        await user.keyboard('{ArrowDown}');

        expect(pickupRadio).toHaveFocus();
        expect(pickupRadio).toBeChecked();
    });

    it('marks its legend disabled while disabled', () => {
        render(<RadioGroup legend={LEGEND} required options={OPTIONS} disabled />);

        const legend = screen.getByText(LEGEND);

        expect(legend).toHaveAttribute('data-disabled');
    });

    it("can't change any option while disabled", async () => {
        const user = userEvent.setup();
        render(<RadioGroup legend={LEGEND} required options={OPTIONS} disabled />);

        const standardRadio = screen.getByRole('radio', { name: 'Standard' });

        await user.click(standardRadio);

        expect(standardRadio).toHaveAttribute('aria-disabled', 'true');
        expect(standardRadio).not.toBeChecked();
    });

    it('marks itself read-only while readOnly', () => {
        render(<RadioGroup legend={LEGEND} required options={OPTIONS} readOnly />);

        const group = screen.getByRole('radiogroup', { name: LEGEND });

        expect(group).toHaveAttribute('aria-readonly', 'true');
    });

    it('marks its legend read-only while readOnly', () => {
        render(<RadioGroup legend={LEGEND} required options={OPTIONS} readOnly />);

        const legend = screen.getByText(LEGEND);

        expect(legend).toHaveClass(labelCss['read-only']);
    });

    it("can't change its value while readOnly", async () => {
        const user = userEvent.setup();
        render(<RadioGroup legend={LEGEND} required options={OPTIONS} defaultValue="standard" readOnly />);

        const standardRadio = screen.getByRole('radio', { name: 'Standard' });
        const expressRadio = screen.getByRole('radio', { name: 'Express' });

        await user.click(expressRadio);

        expect(standardRadio).toBeChecked();
        expect(expressRadio).not.toBeChecked();
    });

    it('focuses the chosen option through its ref', () => {
        const ref = createRef<HTMLInputElement>();
        render(<RadioGroup ref={ref} legend={LEGEND} options={OPTIONS} defaultValue="express" />);

        const expressRadio = screen.getByRole('radio', { name: 'Express' });
        act(() => ref.current?.focus());

        expect(expressRadio).toHaveFocus();
    });

    it('focuses the first enabled option through its ref with no option chosen', () => {
        const ref = createRef<HTMLInputElement>();
        const [standardOption, ...otherOptions] = OPTIONS;
        render(
            <RadioGroup ref={ref} legend={LEGEND} options={[{ ...standardOption, disabled: true }, ...otherOptions]} />,
        );

        const expressRadio = screen.getByRole('radio', { name: 'Express' });
        act(() => ref.current?.focus());

        expect(expressRadio).toHaveFocus();
    });

    it('reports the chosen value to onValueChange', async () => {
        const user = userEvent.setup();
        const onValueChange = jest.fn();
        render(<RadioGroup legend={LEGEND} required options={OPTIONS} onValueChange={onValueChange} />);

        const pickupRadio = screen.getByRole('radio', { name: 'Pick up in store' });

        await user.click(pickupRadio);

        expect(onValueChange).toHaveBeenCalledTimes(1);
        expect(onValueChange).toHaveBeenCalledWith('pickup', expect.anything());
    });

    it('submits the chosen value under its name in a Form', async () => {
        const user = userEvent.setup();
        const onFormSubmit = jest.fn();
        render(
            <Form onFormSubmit={onFormSubmit}>
                <RadioGroup legend={LEGEND} required name="delivery" options={OPTIONS} />
                <Button type="submit">{SUBMIT}</Button>
            </Form>,
        );

        const expressRadio = screen.getByRole('radio', { name: 'Express' });
        const submitButton = screen.getByRole('button', { name: SUBMIT });

        await user.click(expressRadio);
        await user.click(submitButton);

        expect(onFormSubmit).toHaveBeenCalledTimes(1);
        expect(onFormSubmit).toHaveBeenCalledWith({ delivery: 'express' }, expect.anything());
    });

    it('is described by its error', () => {
        render(<RadioGroup legend={LEGEND} required options={OPTIONS} error={ERROR} />);

        const group = screen.getByRole('radiogroup', { name: LEGEND });
        const standardRadio = screen.getByRole('radio', { name: 'Standard' });

        expect(group).toHaveAccessibleDescription(ERROR);
        expect(standardRadio).toHaveAttribute('aria-invalid', 'true');
    });

    it.each([{ error: '' }, { error: [''] }])('is invalid without a message for %j', ({ error }) => {
        render(<RadioGroup legend={LEGEND} options={OPTIONS} error={error} />);

        const group = screen.getByRole('radiogroup', { name: LEGEND });
        const [firstOption] = screen.getAllByRole('radio');

        expect(firstOption).toHaveAttribute('aria-invalid', 'true');
        expect(group).not.toHaveAccessibleDescription();
    });

    it.each([{ error: null }, { error: [] }])("isn't invalid for %j", ({ error }) => {
        render(<RadioGroup legend={LEGEND} options={OPTIONS} error={error} />);

        const [firstOption] = screen.getAllByRole('radio');

        expect(firstOption).not.toHaveAttribute('aria-invalid');
    });

    it('shows no error while disabled', () => {
        render(<RadioGroup legend={LEGEND} options={OPTIONS} disabled error={ERROR} />);

        const group = screen.getByRole('radiogroup', { name: LEGEND });
        const standardRadio = screen.getByRole('radio', { name: 'Standard' });

        expect(group).not.toHaveAccessibleDescription();
        expect(standardRadio).not.toHaveAttribute('aria-invalid');
    });

    it("shows its Form's error for its name", () => {
        render(
            <Form errors={{ delivery: ERROR }}>
                <RadioGroup legend={LEGEND} required name="delivery" options={OPTIONS} />
            </Form>,
        );

        const group = screen.getByRole('radiogroup', { name: LEGEND });

        expect(group).toHaveAccessibleDescription(ERROR);
    });

    it('stacks its options by default, and puts them side by side with a horizontal orientation', () => {
        const { rerender } = render(<RadioGroup legend={LEGEND} required options={OPTIONS} />);

        const standardRadio = screen.getByRole('radio', { name: 'Standard' });
        const options = standardRadio.closest(`.${css.options}`);

        expect(options).toHaveClass(css.vertical);

        rerender(<RadioGroup legend={LEGEND} required options={OPTIONS} orientation="horizontal" />);

        expect(options).toHaveClass(css.horizontal);
    });

    it('places the errors in the options row, under the options', () => {
        render(<RadioGroup legend={LEGEND} required options={OPTIONS} error={ERROR} />);

        const errorMessage = screen.getByText(ERROR);
        const errors = errorMessage.parentElement;
        const optionsRow = errors?.parentElement;

        expect(optionsRow).toHaveClass(css['options-and-errors']);
    });

    it('adds its className to the root', () => {
        render(<RadioGroup legend={LEGEND} required options={OPTIONS} className="custom-group" />);

        const group = screen.getByRole('radiogroup', { name: LEGEND });
        const root = group.parentElement;

        expect(root).toHaveClass('custom-group');
    });

    it('adds the class from a className callback to the root only while invalid', () => {
        const { rerender } = render(
            <RadioGroup legend={LEGEND} required options={OPTIONS} className={pickInvalidClassName} />,
        );

        const group = screen.getByRole('radiogroup', { name: LEGEND });
        const root = group.parentElement;

        expect(root).toHaveClass(css['radio-group']);
        expect(root).not.toHaveClass('invalid-group');

        rerender(
            <RadioGroup legend={LEGEND} required options={OPTIONS} error={ERROR} className={pickInvalidClassName} />,
        );

        expect(root).toHaveClass(css['radio-group'], 'invalid-group');
    });

    it('has no accessibility violations', async () => {
        render(
            <>
                <RadioGroup legend={LEGEND} description={DESCRIPTION} options={OPTIONS} />
                <RadioGroup legend={LEGEND} options={OPTIONS} disabled />
                <RadioGroup legend={LEGEND} options={OPTIONS} error={ERROR} />
            </>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
