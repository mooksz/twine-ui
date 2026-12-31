// Generated from Textarea.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { Field } from '@base-ui/react/field';
import { runAxe } from '@/utils/run-axe';
import type { BaseUIEvent } from '@base-ui/react/types';
import { Textarea } from './Textarea';
import css from './Textarea.module.scss';
import { FormField } from '../form-field/FormField';

const LABEL = 'Message';
const HINT = 'You can change this later.';

function ControlledTextarea() {
    const [message, setMessage] = useState('');

    return (
        <>
            <FormField
                label={LABEL}
                control={<Textarea required characterLimit={10} value={message} onValueChange={setMessage} />}
            />
            <button type="button" onClick={() => setMessage('')}>
                Clear
            </button>
        </>
    );
}

describe('Textarea', () => {
    it('renders a textarea', () => {
        render(<FormField label={LABEL} control={<Textarea required />} />);

        const textarea = screen.getByLabelText(LABEL);

        expect(textarea).toBeInstanceOf(HTMLTextAreaElement);
    });

    describe('uncontrolled', () => {
        it('counts the default value', () => {
            render(<FormField label={LABEL} control={<Textarea required characterLimit={10} defaultValue="Hey" />} />);

            const textarea = screen.getByLabelText(LABEL);

            expect(textarea).toHaveAccessibleDescription('3/10');
        });

        it('counts what the visitor types', async () => {
            const user = userEvent.setup();
            render(<FormField label={LABEL} control={<Textarea required characterLimit={10} />} />);

            const textarea = screen.getByLabelText(LABEL);

            await user.type(textarea, 'Hello');

            expect(textarea).toHaveAccessibleDescription('5/10');
        });

        it('lowers its own count when the visitor deletes', async () => {
            const user = userEvent.setup();
            render(<FormField label={LABEL} control={<Textarea required characterLimit={10} />} />);

            const textarea = screen.getByLabelText(LABEL);

            await user.type(textarea, 'Hello{Backspace}{Backspace}');

            expect(textarea).toHaveValue('Hel');
            expect(textarea).toHaveAccessibleDescription('3/10');
        });

        it('keeps typing past characterLimit and counts every character', async () => {
            const user = userEvent.setup();
            render(<FormField label={LABEL} control={<Textarea required characterLimit={10} />} />);

            const textarea = screen.getByLabelText(LABEL);

            await user.type(textarea, 'Hello world!');

            expect(textarea).toHaveValue('Hello world!');
            expect(textarea).toHaveAccessibleDescription('12/10');
        });

        it('keeps a paste past characterLimit and counts every character', async () => {
            const user = userEvent.setup();
            render(<FormField label={LABEL} control={<Textarea required characterLimit={10} />} />);

            const textarea = screen.getByLabelText(LABEL);

            await user.click(textarea);
            await user.paste('Hello world!');

            expect(textarea).toHaveValue('Hello world!');
            expect(textarea).toHaveAccessibleDescription('12/10');
        });

        it('turns the count red past characterLimit', () => {
            render(
                <FormField
                    label={LABEL}
                    control={<Textarea required characterLimit={10} defaultValue="Hello world!" />}
                />,
            );

            const count = screen.getByText('12/10');

            expect(count).toHaveClass(css['over-limit']);
        });

        it('keeps the count as it is at characterLimit', () => {
            render(
                <FormField
                    label={LABEL}
                    control={<Textarea required characterLimit={10} defaultValue="Hello all!" />}
                />,
            );

            const count = screen.getByText('10/10');

            expect(count).not.toHaveClass(css['over-limit']);
        });
    });

    describe('controlled', () => {
        it('counts the value', () => {
            render(
                <FormField label={LABEL} control={<Textarea required characterLimit={10} value="Hey" readOnly />} />,
            );

            const textarea = screen.getByLabelText(LABEL);

            expect(textarea).toHaveAccessibleDescription('3/10');
        });

        it('counts zero after the value is cleared', async () => {
            const user = userEvent.setup();
            render(<ControlledTextarea />);

            const textarea = screen.getByLabelText(LABEL);
            const clearButton = screen.getByRole('button', { name: 'Clear' });

            await user.type(textarea, 'Hello');
            await user.click(clearButton);

            expect(textarea).toHaveValue('');
            expect(textarea).toHaveAccessibleDescription('0/10');
        });

        it('counts the shorter value when the visitor deletes', async () => {
            const user = userEvent.setup();
            render(<ControlledTextarea />);

            const textarea = screen.getByLabelText(LABEL);

            await user.type(textarea, 'Hello{Backspace}{Backspace}');

            expect(textarea).toHaveValue('Hel');
            expect(textarea).toHaveAccessibleDescription('3/10');
        });

        it('keeps typing past characterLimit and counts every character', async () => {
            const user = userEvent.setup();
            render(<ControlledTextarea />);

            const textarea = screen.getByLabelText(LABEL);

            await user.type(textarea, 'Hello world!');

            expect(textarea).toHaveValue('Hello world!');
            expect(textarea).toHaveAccessibleDescription('12/10');
        });

        it('turns the count red past characterLimit', () => {
            render(
                <FormField
                    label={LABEL}
                    control={<Textarea required characterLimit={10} value="Hello world!" readOnly />}
                />,
            );

            const count = screen.getByText('12/10');

            expect(count).toHaveClass(css['over-limit']);
        });

        it('keeps the count as it is at characterLimit', () => {
            render(
                <FormField
                    label={LABEL}
                    control={<Textarea required characterLimit={10} value="Hello all!" readOnly />}
                />,
            );

            const count = screen.getByText('10/10');

            expect(count).not.toHaveClass(css['over-limit']);
        });
    });

    it('reports a change through onChange and onValueChange', async () => {
        const user = userEvent.setup();
        const onChange = jest.fn();
        const onValueChange = jest.fn();
        render(
            <FormField
                label={LABEL}
                control={<Textarea required onChange={onChange} onValueChange={onValueChange} />}
            />,
        );

        const textarea = screen.getByLabelText(LABEL);

        await user.type(textarea, 'H');

        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ target: textarea }));
        expect(onValueChange).toHaveBeenCalledTimes(1);
        expect(onValueChange).toHaveBeenCalledWith('H', expect.objectContaining({ reason: 'none' }));
    });

    it("skips Base UI's change handling when onChange prevents it", async () => {
        const user = userEvent.setup();
        const onValueChange = jest.fn();
        render(
            <Textarea
                onChange={event => (event as BaseUIEvent<typeof event>).preventBaseUIHandler()}
                onValueChange={onValueChange}
            />,
        );

        const textarea = screen.getByRole('textbox');

        await user.type(textarea, 'H');

        expect(onValueChange).not.toHaveBeenCalled();
    });

    it('shows the count its own characterCount returns', async () => {
        const user = userEvent.setup();
        render(
            <FormField
                label={LABEL}
                control={
                    <Textarea
                        characterLimit={10}
                        characterCount={({ count, limit }) => `${count} of ${limit} characters`}
                    />
                }
            />,
        );

        const textarea = screen.getByLabelText(LABEL);

        await user.type(textarea, 'Hey');

        expect(textarea).toHaveAccessibleDescription('3 of 10 characters');
    });

    it('shows its own characterCount without a limit', () => {
        render(<Textarea defaultValue="Hey" characterCount={({ count }) => `${count} characters`} />);

        const textarea = screen.getByRole('textbox');

        expect(textarea).toHaveAccessibleDescription('3 characters');
    });

    it('shows no count while its own characterCount returns an empty text', () => {
        render(<Textarea characterLimit={10} characterCount={() => ''} />);

        const textarea = screen.getByRole('textbox');

        expect(textarea).not.toHaveAttribute('aria-describedby');
    });

    it('turns its own characterCount red past characterLimit', () => {
        render(
            <Textarea
                characterLimit={10}
                defaultValue="Hello world!"
                characterCount={({ count }) => `${count} typed`}
            />,
        );

        const count = screen.getByText('12 typed');

        expect(count).toHaveClass(css['over-limit']);
    });

    it('leaves checking characterLimit to the app', () => {
        render(<Textarea characterLimit={10} />);

        const textarea = screen.getByRole('textbox');

        expect(textarea).not.toHaveAttribute('maxlength');
    });

    it('stops typing and cuts off a paste at maxLength, like a native textarea', async () => {
        const user = userEvent.setup();
        render(<Textarea maxLength={10} />);

        const textarea = screen.getByRole('textbox');

        await user.type(textarea, 'Hello');
        await user.paste(' world!');

        expect(textarea).toHaveValue('Hello worl');
        expect(textarea).toHaveAccessibleDescription('10/10');
    });

    it('counts up to maxLength with a characterLimit of 0', () => {
        render(<Textarea characterLimit={0} maxLength={10} defaultValue="Hey" />);

        const textarea = screen.getByRole('textbox');

        expect(textarea).toHaveAccessibleDescription('3/10');
    });

    it('counts up to characterLimit when it also has a maxLength', () => {
        render(<Textarea characterLimit={5} maxLength={10} defaultValue="Hey" />);

        const textarea = screen.getByRole('textbox');

        expect(textarea).toHaveAttribute('maxlength', '10');
        expect(textarea).toHaveAccessibleDescription('3/5');
    });

    it('shows no count without a limit', () => {
        render(<FormField label={LABEL} control={<Textarea required defaultValue="Hey" />} />);

        const textarea = screen.getByLabelText(LABEL);
        const count = screen.queryByText(/^\d+\//);

        expect(count).not.toBeInTheDocument();
        expect(textarea).not.toHaveAccessibleDescription();
    });

    it('treats a characterLimit of 0 as no limit', () => {
        render(<FormField label={LABEL} control={<Textarea required characterLimit={0} defaultValue="Hey" />} />);

        const textarea = screen.getByLabelText(LABEL);
        const count = screen.queryByText(/^\d+\//);

        expect(count).not.toBeInTheDocument();
        expect(textarea).not.toHaveAccessibleDescription();
    });

    it('hides the count when asked to', () => {
        render(
            <FormField
                label={LABEL}
                control={<Textarea required characterLimit={10} defaultValue="Hey" characterCount={false} />}
            />,
        );

        const textarea = screen.getByLabelText(LABEL);
        // Any count, so a change in its format can't make this pass.
        const count = screen.queryByText(/\d+\/10/);

        expect(count).not.toBeInTheDocument();
        expect(textarea).not.toHaveAccessibleDescription();
    });

    it('describes the textarea with the element holding the count', () => {
        render(<FormField label={LABEL} control={<Textarea required characterLimit={10} />} />);

        const textarea = screen.getByLabelText(LABEL);
        const count = screen.getByText('0/10');

        expect(textarea).toHaveAttribute('aria-describedby', count.id);
    });

    it('shows its count and is described by it without a FormField', () => {
        render(<Textarea characterLimit={10} defaultValue="Hey" />);

        const textarea = screen.getByRole('textbox');
        const count = screen.getByText('3/10');

        expect(count).toBeVisible();
        expect(textarea).toHaveAccessibleDescription('3/10');
    });

    it('is described by its own aria-describedby and its count', () => {
        render(
            <>
                <p id="hint">{HINT}</p>
                <Textarea characterLimit={10} aria-describedby="hint" />
            </>,
        );

        const textarea = screen.getByRole('textbox');

        expect(textarea).toHaveAccessibleDescription(`${HINT} 0/10`);
    });

    it('puts its count right after the textarea, where the stylesheet dims it while disabled', () => {
        render(<FormField label={LABEL} disabled control={<Textarea characterLimit={10} defaultValue="Hey" />} />);

        const textarea = screen.getByRole('textbox');
        const count = screen.getByText('3/10');

        expect(textarea).toBeDisabled();
        expect(textarea.nextElementSibling).toBe(count);
    });

    it('puts its count right after the textarea, where the stylesheet dims it while read-only', () => {
        render(<FormField label={LABEL} control={<Textarea readOnly characterLimit={10} defaultValue="Hey" />} />);

        const textarea = screen.getByRole('textbox');
        const count = screen.getByText('3/10');

        expect(textarea).toHaveAttribute('readonly');
        expect(textarea.nextElementSibling).toBe(count);
    });

    it('keeps the count as it is while its FormField is invalid', () => {
        render(<FormField label={LABEL} invalid control={<Textarea characterLimit={10} defaultValue="Hey" />} />);

        const count = screen.getByText('3/10');

        expect(count).not.toHaveClass(css['over-limit']);
    });

    it('submits nothing while disabled', () => {
        render(
            <form aria-label="Order">
                <Textarea name="field" defaultValue="Hello" disabled />
            </form>,
        );

        const form = screen.getByRole<HTMLFormElement>('form');

        expect([...new FormData(form)]).toEqual([]);
    });

    it('blocks its form while required and empty', () => {
        render(
            <form aria-label="Order">
                <Textarea name="field" required />
            </form>,
        );

        const form = screen.getByRole<HTMLFormElement>('form');

        expect(form.checkValidity()).toBe(false);
    });

    it('leaves a disabled, required one out of form validation', () => {
        render(
            <form aria-label="Order">
                <Textarea name="field" required disabled />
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
                <Textarea aria-labelledby="own-label" aria-describedby="hint" />
            </>,
        );

        const textarea = screen.getByRole('textbox');

        expect(textarea).toHaveAccessibleName(LABEL);
        expect(textarea).toHaveAccessibleDescription(HINT);
    });

    it('is invalid with its own aria-invalid', () => {
        render(<Textarea aria-invalid />);

        const textarea = screen.getByRole('textbox');

        expect(textarea).toHaveAttribute('aria-invalid', 'true');
    });

    it('puts its own id on the textarea', () => {
        render(<Textarea id="own-id" />);

        const textarea = screen.getByRole('textbox');

        expect(textarea).toHaveAttribute('id', 'own-id');
    });

    it('calls its own onFocus and onBlur', async () => {
        const user = userEvent.setup();
        const onFocus = jest.fn();
        const onBlur = jest.fn();
        render(<Textarea onFocus={onFocus} onBlur={onBlur} />);

        await user.tab();
        await user.tab();

        expect(onFocus).toHaveBeenCalledTimes(1);
        expect(onBlur).toHaveBeenCalledTimes(1);
    });

    it('has no accessibility violations', async () => {
        render(
            <>
                <Textarea aria-label={LABEL} characterLimit={10} />
                <Textarea aria-label={LABEL} disabled />
                <Field.Root invalid>
                    <Textarea aria-label={LABEL} />
                </Field.Root>
            </>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
