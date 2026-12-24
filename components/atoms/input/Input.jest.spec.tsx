// Generated from Input.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { Input as BaseInput } from '@base-ui/react/input';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Field } from '@base-ui/react/field';
import { runAxe } from '@/utils/run-axe';
import { Input } from './Input';
import css from './Input.module.scss';

const LABEL = 'Email address';
const HINT = 'You can change this later.';

function pickDisabledClassName(state: BaseInput.State) {
    return state.disabled ? 'disabled-input' : undefined;
}

describe('Input', () => {
    it('renders a textbox', () => {
        render(<Input aria-label={LABEL} />);

        const input = screen.getByRole('textbox', { name: LABEL });

        expect(input).toBeInstanceOf(HTMLInputElement);
    });

    describe('icon', () => {
        it('puts the icon at the start by default, hidden from assistive technology', () => {
            render(<Input aria-label={LABEL} icon={<svg data-testid="icon" />} />);

            const input = screen.getByRole('textbox', { name: LABEL });
            const icon = screen.getByTestId('icon');
            const iconSlot = icon.parentElement;

            expect(iconSlot).toHaveAttribute('aria-hidden', 'true');
            expect(iconSlot).toHaveClass(css.start);
            expect(iconSlot).not.toHaveClass(css.end);
            expect(input).toHaveClass(css['with-icon'], css['with-icon-start']);
            expect(input).not.toHaveClass(css['with-icon-end']);
        });

        it('puts the icon at the end, hidden from assistive technology', () => {
            render(<Input aria-label={LABEL} icon={<svg data-testid="icon" />} alignIcon="end" />);

            const input = screen.getByRole('textbox', { name: LABEL });
            const icon = screen.getByTestId('icon');
            const iconSlot = icon.parentElement;

            expect(iconSlot).toHaveAttribute('aria-hidden', 'true');
            expect(iconSlot).toHaveClass(css.end);
            expect(iconSlot).not.toHaveClass(css.start);
            expect(input).toHaveClass(css['with-icon'], css['with-icon-end']);
            expect(input).not.toHaveClass(css['with-icon-start']);
        });

        it('makes no room for an icon without one', () => {
            render(<Input aria-label={LABEL} />);

            const input = screen.getByRole('textbox', { name: LABEL });
            const wrapper = input.parentElement;

            expect(wrapper?.children).toHaveLength(1);

            expect(input).not.toHaveClass(css['with-icon']);
            expect(input).not.toHaveClass(css['with-icon-start']);
            expect(input).not.toHaveClass(css['with-icon-end']);
        });
    });

    describe('Base UI props', () => {
        it('passes props on to the input', () => {
            render(<Input aria-label={LABEL} type="email" name="email" placeholder="name@example.com" disabled />);

            const input = screen.getByRole('textbox', { name: LABEL });

            expect(input).toHaveAttribute('type', 'email');
            expect(input).toHaveAttribute('name', 'email');
            expect(input).toHaveAttribute('placeholder', 'name@example.com');
            expect(input).toBeDisabled();
            expect(input).toHaveAttribute('data-disabled');
        });

        it('reports a change through onChange and onValueChange', async () => {
            const user = userEvent.setup();
            const onChange = jest.fn();
            const onValueChange = jest.fn();
            render(<Input aria-label={LABEL} onChange={onChange} onValueChange={onValueChange} />);

            const input = screen.getByRole('textbox', { name: LABEL });

            await user.type(input, 'H');

            expect(input).toHaveValue('H');
            expect(onChange).toHaveBeenCalledTimes(1);
            expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ target: input }));
            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith('H', expect.anything());
        });

        it('adds its className to the input and wrapperClassName to the wrapper', () => {
            render(<Input aria-label={LABEL} className="custom-input" wrapperClassName="custom-wrapper" />);

            const input = screen.getByRole('textbox', { name: LABEL });
            const wrapper = input.parentElement;

            expect(input).toHaveClass(css.input, 'custom-input');
            expect(wrapper).toHaveClass(css.wrapper, 'custom-wrapper');
        });

        it('adds the class from a className callback only while disabled', () => {
            const { rerender } = render(<Input aria-label={LABEL} className={pickDisabledClassName} />);

            const input = screen.getByRole('textbox', { name: LABEL });

            expect(input).toHaveClass(css.input);
            expect(input).not.toHaveClass('disabled-input');

            rerender(<Input aria-label={LABEL} disabled className={pickDisabledClassName} />);

            expect(input).toHaveClass(css.input, 'disabled-input');
        });
    });

    it('submits nothing while disabled', () => {
        render(
            <form aria-label="Order">
                <Input name="field" defaultValue="Jane" disabled />
            </form>,
        );

        const form = screen.getByRole<HTMLFormElement>('form');

        expect([...new FormData(form)]).toEqual([]);
    });

    it('blocks its form while required and empty', () => {
        render(
            <form aria-label="Order">
                <Input name="field" required />
            </form>,
        );

        const form = screen.getByRole<HTMLFormElement>('form');

        expect(form.checkValidity()).toBe(false);
    });

    it('leaves a disabled, required one out of form validation', () => {
        render(
            <form aria-label="Order">
                <Input name="field" required disabled />
            </form>,
        );

        const form = screen.getByRole<HTMLFormElement>('form');

        expect(form.checkValidity()).toBe(true);
    });

    it('is named and described by its own aria props', () => {
        render(
            <>
                <p id="own-label">{LABEL}</p>
                <p id="hint">{HINT}</p>
                <Input aria-labelledby="own-label" aria-describedby="hint" />
            </>,
        );

        const input = screen.getByRole('textbox');

        expect(input).toHaveAccessibleName(LABEL);
        expect(input).toHaveAccessibleDescription(HINT);
    });

    it('is invalid with its own aria-invalid', () => {
        render(<Input aria-invalid />);

        const input = screen.getByRole('textbox');

        expect(input).toHaveAttribute('aria-invalid', 'true');
    });

    it('puts its own id on the input', () => {
        render(<Input id="own-id" />);

        const input = screen.getByRole('textbox');

        expect(input).toHaveAttribute('id', 'own-id');
    });

    it('calls its own onFocus and onBlur', async () => {
        const user = userEvent.setup();
        const onFocus = jest.fn();
        const onBlur = jest.fn();
        render(<Input onFocus={onFocus} onBlur={onBlur} />);

        await user.tab();
        await user.tab();

        expect(onFocus).toHaveBeenCalledTimes(1);
        expect(onBlur).toHaveBeenCalledTimes(1);
    });

    it('has no accessibility violations', async () => {
        render(
            <>
                <Input aria-label={LABEL} />
                <Input aria-label={LABEL} disabled />
                <Field.Root invalid>
                    <Input aria-label={LABEL} />
                </Field.Root>
            </>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
