// Generated from CheckboxItem.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { CheckboxGroup } from '@base-ui/react/checkbox-group';
import { Field } from '@base-ui/react/field';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { runAxe } from '@/utils/run-axe';
import { CheckboxItem } from './CheckboxItem';
import css from './CheckboxItem.module.scss';

const LABEL = 'Gift wrap';

describe('CheckboxItem', () => {
    it('is a checkbox named by its label, toggled by clicking the label', async () => {
        const user = userEvent.setup();
        render(
            <Field.Root>
                <CheckboxItem label={LABEL} />
            </Field.Root>,
        );

        const checkbox = screen.getByRole('checkbox', { name: LABEL });
        const label = screen.getByText(LABEL);

        await user.click(label);

        expect(checkbox).toBeChecked();
    });

    it('shows invalid while the Field around it is invalid', () => {
        render(
            <Field.Root invalid>
                <CheckboxItem label={LABEL} />
            </Field.Root>,
        );

        const checkbox = screen.getByRole('checkbox', { name: LABEL });

        expect(checkbox).toHaveAttribute('data-invalid');
        expect(checkbox).toHaveAttribute('aria-invalid', 'true');
    });

    it('shows disabled while the Field around it is disabled', () => {
        render(
            <Field.Root disabled>
                <CheckboxItem label={LABEL} />
            </Field.Root>,
        );

        const checkbox = screen.getByRole('checkbox', { name: LABEL });

        expect(checkbox).toHaveAttribute('data-disabled');
    });

    it("can't be toggled while disabled", async () => {
        const user = userEvent.setup();
        render(
            <Field.Root>
                <CheckboxItem label={LABEL} disabled />
            </Field.Root>,
        );

        const checkbox = screen.getByRole('checkbox', { name: LABEL });
        const label = screen.getByText(LABEL);

        await user.click(checkbox);
        await user.click(label);

        expect(checkbox).toHaveAttribute('aria-disabled', 'true');
        expect(checkbox).not.toBeChecked();
    });

    it('reports its value to the checkbox group around it', async () => {
        const user = userEvent.setup();
        const onValueChange = jest.fn();
        render(
            <Field.Root>
                <CheckboxGroup onValueChange={onValueChange}>
                    <CheckboxItem label={LABEL} value="gift-wrap" />
                </CheckboxGroup>
            </Field.Root>,
        );

        const checkbox = screen.getByRole('checkbox', { name: LABEL });

        await user.click(checkbox);

        expect(onValueChange).toHaveBeenCalledTimes(1);
        expect(onValueChange).toHaveBeenCalledWith(['gift-wrap'], expect.anything());
    });

    it('adds its className to the label', () => {
        render(
            <Field.Root>
                <CheckboxItem label={LABEL} className="custom-checkbox" />
            </Field.Root>,
        );

        const checkbox = screen.getByRole('checkbox', { name: LABEL });
        const label = checkbox.closest('label');

        expect(label).toHaveClass(css.label, 'custom-checkbox');
    });

    it('has no accessibility violations', async () => {
        render(
            <>
                <Field.Root>
                    <CheckboxItem label={LABEL} />
                </Field.Root>
                <Field.Root disabled>
                    <CheckboxItem label={LABEL} />
                </Field.Root>
                <Field.Root invalid>
                    <CheckboxItem label={LABEL} />
                </Field.Root>
            </>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
