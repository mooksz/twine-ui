// Generated from CheckboxGroup.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { Field } from '@base-ui/react/field';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { runAxe } from '@/utils/run-axe';
import { CheckboxGroup } from './CheckboxGroup';
import css from './CheckboxGroup.module.scss';
import { Form } from '../form/Form';
import labelCss from '@/components/atoms/label/Label.module.scss';

const LEGEND = 'Extras';
const DESCRIPTION = 'Pick as many as you like.';
const ERROR = 'Pick at least one.';
const OPTIONS = [
    { value: 'gift-wrap', label: 'Gift wrap' },
    { value: 'card', label: 'Greeting card' },
    { value: 'express', label: 'Express delivery' },
];

function pickInvalidClassName(state: Field.Root.State) {
    return state.valid === false ? 'invalid-group' : undefined;
}

describe('CheckboxGroup', () => {
    it('is a group named by its legend and described by its description', () => {
        render(<CheckboxGroup legend={LEGEND} description={DESCRIPTION} options={OPTIONS} />);

        const group = screen.getByRole('group', { name: LEGEND });

        expect(group).toHaveAccessibleDescription(DESCRIPTION);
    });

    it('submits its Form with no option checked', async () => {
        const user = userEvent.setup();
        const onFormSubmit = jest.fn();
        render(
            <Form onFormSubmit={onFormSubmit}>
                <CheckboxGroup legend={LEGEND} name="extras" options={OPTIONS} />
                <button type="submit">Send</button>
            </Form>,
        );

        const submitButton = screen.getByRole('button', { name: 'Send' });

        await user.click(submitButton);

        expect(onFormSubmit).toHaveBeenCalledTimes(1);
    });

    it('is described by its error', () => {
        render(<CheckboxGroup legend={LEGEND} options={OPTIONS} error={ERROR} />);

        const group = screen.getByRole('group', { name: LEGEND });
        const giftWrapCheckbox = screen.getByRole('checkbox', { name: 'Gift wrap' });

        expect(group).toHaveAccessibleDescription(ERROR);
        expect(giftWrapCheckbox).toHaveAttribute('aria-invalid', 'true');
    });

    it.each([{ error: '' }, { error: [''] }])('is invalid without a message for %j', ({ error }) => {
        render(<CheckboxGroup legend={LEGEND} options={OPTIONS} error={error} />);

        const group = screen.getByRole('group', { name: LEGEND });
        const [firstOption] = screen.getAllByRole('checkbox');

        expect(firstOption).toHaveAttribute('aria-invalid', 'true');
        expect(group).not.toHaveAccessibleDescription();
    });

    it.each([{ error: null }, { error: [] }])("isn't invalid for %j", ({ error }) => {
        render(<CheckboxGroup legend={LEGEND} options={OPTIONS} error={error} />);

        const [firstOption] = screen.getAllByRole('checkbox');

        expect(firstOption).not.toHaveAttribute('aria-invalid');
    });

    it('shows no error while disabled', () => {
        render(<CheckboxGroup legend={LEGEND} options={OPTIONS} disabled error={ERROR} />);

        const group = screen.getByRole('group', { name: LEGEND });
        const giftWrapCheckbox = screen.getByRole('checkbox', { name: 'Gift wrap' });

        expect(group).not.toHaveAccessibleDescription();
        expect(giftWrapCheckbox).not.toHaveAttribute('aria-invalid');
    });

    it('shows every checkbox invalid while invalid', () => {
        render(<CheckboxGroup legend={LEGEND} options={OPTIONS} invalid />);

        const checkboxes = screen.getAllByRole('checkbox');

        for (const checkbox of checkboxes) {
            expect(checkbox).toHaveAttribute('data-invalid');
        }
    });

    it("shows its Form's error for its name", () => {
        render(
            <Form errors={{ extras: ERROR }}>
                <CheckboxGroup legend={LEGEND} name="extras" options={OPTIONS} />
            </Form>,
        );

        const group = screen.getByRole('group', { name: LEGEND });

        expect(group).toHaveAccessibleDescription(ERROR);
    });

    it('reports the checked values to onValueChange', async () => {
        const user = userEvent.setup();
        const onValueChange = jest.fn();
        render(<CheckboxGroup legend={LEGEND} options={OPTIONS} onValueChange={onValueChange} />);

        const giftWrapCheckbox = screen.getByRole('checkbox', { name: 'Gift wrap' });
        const expressLabel = screen.getByText('Express delivery');

        await user.click(giftWrapCheckbox);
        await user.click(expressLabel);

        expect(onValueChange).toHaveBeenLastCalledWith(['gift-wrap', 'express'], expect.anything());
    });

    it('submits the checked values under its name in a Form', async () => {
        const user = userEvent.setup();
        const onFormSubmit = jest.fn();
        render(
            <Form onFormSubmit={onFormSubmit}>
                <CheckboxGroup legend={LEGEND} name="extras" options={OPTIONS} defaultValue={['card']} />
                <button type="submit">Send</button>
            </Form>,
        );

        const giftWrapCheckbox = screen.getByRole('checkbox', { name: 'Gift wrap' });
        const submitButton = screen.getByRole('button', { name: 'Send' });

        await user.click(giftWrapCheckbox);
        await user.click(submitButton);

        expect(onFormSubmit).toHaveBeenCalledTimes(1);
        expect(onFormSubmit).toHaveBeenCalledWith({ extras: ['card', 'gift-wrap'] }, expect.anything());
    });

    it("can't change a disabled option", async () => {
        const user = userEvent.setup();
        const options = [...OPTIONS.slice(0, 2), { value: 'express', label: 'Express delivery', disabled: true }];
        render(<CheckboxGroup legend={LEGEND} options={options} />);

        const expressCheckbox = screen.getByRole('checkbox', { name: 'Express delivery' });
        const cardCheckbox = screen.getByRole('checkbox', { name: 'Greeting card' });

        await user.click(expressCheckbox);
        await user.click(cardCheckbox);

        expect(expressCheckbox).not.toBeChecked();
        expect(cardCheckbox).toBeChecked();
    });

    it('marks its legend disabled while disabled', () => {
        render(<CheckboxGroup legend={LEGEND} options={OPTIONS} disabled />);

        const legend = screen.getByText(LEGEND);

        expect(legend).toHaveAttribute('data-disabled');
    });

    it('marks its legend read-only while readOnly', () => {
        render(<CheckboxGroup legend={LEGEND} options={OPTIONS} readOnly />);

        const legend = screen.getByText(LEGEND);

        expect(legend).toHaveClass(labelCss['read-only']);
    });

    it('marks its options read-only while readOnly', () => {
        render(<CheckboxGroup legend={LEGEND} options={OPTIONS} readOnly />);

        const giftWrapCheckbox = screen.getByRole('checkbox', { name: 'Gift wrap' });

        expect(giftWrapCheckbox).toHaveAttribute('aria-readonly', 'true');
    });

    it("can't change any option while readOnly", async () => {
        const user = userEvent.setup();
        render(<CheckboxGroup legend={LEGEND} options={OPTIONS} defaultValue={['card']} readOnly />);

        const giftWrapCheckbox = screen.getByRole('checkbox', { name: 'Gift wrap' });
        const cardCheckbox = screen.getByRole('checkbox', { name: 'Greeting card' });

        await user.click(giftWrapCheckbox);
        await user.click(cardCheckbox);

        expect(giftWrapCheckbox).not.toBeChecked();
        expect(cardCheckbox).toBeChecked();
    });

    it("can't change any option while disabled", async () => {
        const user = userEvent.setup();
        render(<CheckboxGroup legend={LEGEND} options={OPTIONS} disabled />);

        const giftWrapCheckbox = screen.getByRole('checkbox', { name: 'Gift wrap' });

        await user.click(giftWrapCheckbox);

        expect(giftWrapCheckbox).toHaveAttribute('aria-disabled', 'true');
        expect(giftWrapCheckbox).not.toBeChecked();
    });

    it('stacks its options by default, and puts them side by side with a horizontal orientation', () => {
        const { rerender } = render(<CheckboxGroup legend={LEGEND} options={OPTIONS} />);

        const giftWrapCheckbox = screen.getByRole('checkbox', { name: 'Gift wrap' });
        const options = giftWrapCheckbox.closest(`.${css.options}`);

        expect(options).toHaveClass(css.vertical);

        rerender(<CheckboxGroup legend={LEGEND} options={OPTIONS} orientation="horizontal" />);

        expect(options).toHaveClass(css.horizontal);
    });

    it('places the errors in the options row, under the options', () => {
        render(<CheckboxGroup legend={LEGEND} options={OPTIONS} error={ERROR} />);

        const errorMessage = screen.getByText(ERROR);
        const errors = errorMessage.parentElement;
        const optionsRow = errors?.parentElement;

        expect(optionsRow).toHaveClass(css['options-and-errors']);
    });

    it('adds its className to the root', () => {
        render(<CheckboxGroup legend={LEGEND} options={OPTIONS} className="custom-group" />);

        const group = screen.getByRole('group', { name: LEGEND });
        const root = group.parentElement;

        expect(root).toHaveClass('custom-group');
    });

    it('adds the class from a className callback to the root only while invalid', () => {
        const { rerender } = render(
            <CheckboxGroup legend={LEGEND} options={OPTIONS} className={pickInvalidClassName} />,
        );

        const group = screen.getByRole('group', { name: LEGEND });
        const root = group.parentElement;

        expect(root).toHaveClass(css['checkbox-group']);
        expect(root).not.toHaveClass('invalid-group');

        rerender(<CheckboxGroup legend={LEGEND} options={OPTIONS} error={ERROR} className={pickInvalidClassName} />);

        expect(root).toHaveClass(css['checkbox-group'], 'invalid-group');
    });

    it('points its ref at the first option', () => {
        const ref = createRef<HTMLElement>();
        render(<CheckboxGroup ref={ref} legend={LEGEND} options={OPTIONS} />);

        const [firstCheckbox] = screen.getAllByRole('checkbox');

        expect(ref.current).toBe(firstCheckbox);
    });

    it('skips a disabled option for its ref', () => {
        const ref = createRef<HTMLElement>();
        const [firstOption, ...otherOptions] = OPTIONS;
        render(
            <CheckboxGroup ref={ref} legend={LEGEND} options={[{ ...firstOption, disabled: true }, ...otherOptions]} />,
        );

        const [, secondCheckbox] = screen.getAllByRole('checkbox');

        expect(ref.current).toBe(secondCheckbox);
    });

    it('has no accessibility violations', async () => {
        render(
            <>
                <CheckboxGroup legend={LEGEND} description={DESCRIPTION} options={OPTIONS} />
                <CheckboxGroup legend={LEGEND} options={OPTIONS} disabled />
                <CheckboxGroup legend={LEGEND} options={OPTIONS} error={ERROR} />
            </>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
