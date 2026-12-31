// Generated from Checkbox.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, type FormEvent } from 'react';
import { runAxe } from '@/utils/run-axe';
import { Checkbox } from './Checkbox';
import css from './Checkbox.module.scss';
import { Button } from '../button/Button';
import { Form } from '../form/Form';

const LABEL = 'I accept the terms';
const SUBMIT = 'Send';
const ERROR = 'Accept the terms to continue.';

describe('Checkbox', () => {
    it('toggles when clicked', async () => {
        const user = userEvent.setup();
        render(<Checkbox label={LABEL} />);

        const checkbox = screen.getByRole('checkbox', { name: LABEL });

        await user.click(checkbox);

        expect(checkbox).toBeChecked();

        await user.click(checkbox);

        expect(checkbox).not.toBeChecked();
    });

    it('points its ref at the checkbox', () => {
        const ref = createRef<HTMLElement>();
        render(<Checkbox ref={ref} label={LABEL} />);

        const checkbox = screen.getByRole('checkbox', { name: LABEL });

        expect(ref.current).toBe(checkbox);
    });

    it('toggles when its label is clicked', async () => {
        const user = userEvent.setup();
        render(<Checkbox label={LABEL} />);

        const checkbox = screen.getByRole('checkbox', { name: LABEL });
        const label = screen.getByText(LABEL);

        await user.click(label);

        expect(checkbox).toBeChecked();
    });

    it('toggles with Space', async () => {
        const user = userEvent.setup();
        render(<Checkbox label={LABEL} />);

        const checkbox = screen.getByRole('checkbox', { name: LABEL });

        await user.tab();
        await user.keyboard(' ');

        expect(checkbox).toHaveFocus();
        expect(checkbox).toBeChecked();
    });

    it('reports the new state to onCheckedChange', async () => {
        const user = userEvent.setup();
        const onCheckedChange = jest.fn();
        render(<Checkbox label={LABEL} defaultChecked onCheckedChange={onCheckedChange} />);

        const checkbox = screen.getByRole('checkbox', { name: LABEL });

        await user.click(checkbox);

        expect(onCheckedChange).toHaveBeenCalledTimes(1);
        expect(onCheckedChange).toHaveBeenCalledWith(false, expect.anything());
    });

    it('submits its value under its name in a Form', async () => {
        const user = userEvent.setup();
        const onSubmit = jest.fn((event: FormEvent<HTMLFormElement>) => {
            event.preventDefault();

            return Object.fromEntries(new FormData(event.currentTarget));
        });
        render(
            <Form onSubmit={onSubmit}>
                <Checkbox label={LABEL} name="terms" value="accepted" />
                <Button type="submit">{SUBMIT}</Button>
            </Form>,
        );

        const checkbox = screen.getByRole('checkbox', { name: LABEL });
        const submitButton = screen.getByRole('button', { name: SUBMIT });

        await user.click(checkbox);
        await user.click(submitButton);

        expect(onSubmit).toHaveLastReturnedWith({ terms: 'accepted' });
    });

    it("can't be toggled while disabled", async () => {
        const user = userEvent.setup();
        render(<Checkbox label={LABEL} disabled />);

        const checkbox = screen.getByRole('checkbox', { name: LABEL });
        const label = screen.getByText(LABEL);

        await user.click(checkbox);
        await user.click(label);

        expect(checkbox).toHaveAttribute('aria-disabled', 'true');
        expect(checkbox).not.toBeChecked();
    });

    it('is invalid while its Form has an error for its name', () => {
        render(
            <Form errors={{ terms: ERROR }}>
                <Checkbox label={LABEL} name="terms" />
            </Form>,
        );

        const checkbox = screen.getByRole('checkbox', { name: LABEL });

        expect(checkbox).toHaveAttribute('aria-invalid', 'true');
    });

    it('is invalid with invalid', () => {
        render(<Checkbox label={LABEL} invalid />);

        const checkbox = screen.getByRole('checkbox', { name: LABEL });

        expect(checkbox).toHaveAttribute('aria-invalid', 'true');
    });

    it('shows its error and is described by it', () => {
        render(<Checkbox label={LABEL} error={ERROR} />);

        const checkbox = screen.getByRole('checkbox', { name: LABEL });

        expect(checkbox).toHaveAttribute('aria-invalid', 'true');
        expect(checkbox).toHaveAccessibleDescription(ERROR);
    });

    it.each([{ error: '' }, { error: [''] }])('is invalid without a message for %j', ({ error }) => {
        render(<Checkbox label={LABEL} error={error} />);

        const checkbox = screen.getByRole('checkbox', { name: LABEL });

        expect(checkbox).toHaveAttribute('aria-invalid', 'true');
        expect(checkbox).not.toHaveAccessibleDescription();
    });

    it.each([{ error: null }, { error: [] }])("isn't invalid for %j", ({ error }) => {
        render(<Checkbox label={LABEL} error={error} />);

        const checkbox = screen.getByRole('checkbox', { name: LABEL });

        expect(checkbox).not.toHaveAttribute('aria-invalid');
    });

    it('shows no error while disabled', () => {
        render(<Checkbox label={LABEL} disabled error={ERROR} />);

        const checkbox = screen.getByRole('checkbox', { name: LABEL });

        expect(checkbox).not.toHaveAttribute('aria-invalid');
        expect(checkbox).not.toHaveAccessibleDescription();
    });

    it("shows its Form's error for its name", () => {
        render(
            <Form errors={{ terms: ERROR }}>
                <Checkbox label={LABEL} name="terms" />
            </Form>,
        );

        const checkbox = screen.getByRole('checkbox', { name: LABEL });

        expect(checkbox).toHaveAccessibleDescription(ERROR);
    });

    it("clears its Form's error once it's toggled", async () => {
        const user = userEvent.setup();
        render(
            <Form errors={{ terms: ERROR }}>
                <Checkbox label={LABEL} name="terms" />
            </Form>,
        );

        const checkbox = screen.getByRole('checkbox', { name: LABEL });

        await user.click(checkbox);

        const errorMessage = screen.queryByText(ERROR);

        expect(errorMessage).not.toBeInTheDocument();
        expect(checkbox).not.toHaveAttribute('aria-invalid');
    });

    it('places itself from the label row', () => {
        render(<Checkbox label={LABEL} />);

        const checkbox = screen.getByRole('checkbox', { name: LABEL });
        const field = checkbox.closest('label')?.parentElement?.parentElement;

        expect(field).toHaveClass(css.field);
    });

    it('adds its className to the label', () => {
        render(<Checkbox label={LABEL} className="custom-checkbox" />);

        const checkbox = screen.getByRole('checkbox', { name: LABEL });
        const label = checkbox.closest('label');

        expect(label).toHaveClass('custom-checkbox');
    });

    it('has no accessibility violations', async () => {
        render(
            <>
                <Checkbox label={LABEL} />
                <Checkbox label={LABEL} disabled />
                <Checkbox label={LABEL} error={ERROR} />
            </>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
