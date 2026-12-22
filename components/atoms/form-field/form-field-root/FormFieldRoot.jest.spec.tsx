// Generated from FormFieldRoot.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { Field } from '@base-ui/react/field';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { use } from 'react';
import { ControlErrorContext } from './control-error-context';
import { FormFieldRoot } from './FormFieldRoot';

const START_ERROR = 'The start date is not available.';
const END_ERROR = 'The end date is not available.';

type ControlWithOwnErrorProps = {
    id: string;
    error: string;
};

function ControlWithOwnError(props: Readonly<ControlWithOwnErrorProps>) {
    const { id, error } = props;
    const { setControlError } = use(ControlErrorContext);

    return (
        <>
            <button type="button" onClick={() => setControlError?.({ id, error })}>
                Report {id}
            </button>
            <button type="button" onClick={() => setControlError?.({ id, error: undefined })}>
                Clear {id}
            </button>
        </>
    );
}

function SharedErrors() {
    const { controlErrors } = use(ControlErrorContext);

    return <p>Errors: {controlErrors?.join(' ')}</p>;
}

describe('FormFieldRoot', () => {
    it("shares its control's error and is invalid until the control clears it", async () => {
        const user = userEvent.setup();
        render(
            <FormFieldRoot>
                <Field.Control />
                <ControlWithOwnError id="start" error={START_ERROR} />
                <SharedErrors />
            </FormFieldRoot>,
        );

        const control = screen.getByRole('textbox');
        const sharedErrors = screen.getByText(/^Errors:/);
        const reportButton = screen.getByRole('button', { name: 'Report start' });
        const clearButton = screen.getByRole('button', { name: 'Clear start' });

        expect(control).not.toHaveAttribute('aria-invalid');

        await user.click(reportButton);
        expect(sharedErrors).toHaveTextContent(`Errors: ${START_ERROR}`);
        expect(control).toHaveAttribute('aria-invalid', 'true');

        await user.click(clearButton);
        expect(sharedErrors).toHaveTextContent(/^Errors:$/);
        expect(control).not.toHaveAttribute('aria-invalid');
    });

    it('keeps the error of one control when another clears its own', async () => {
        const user = userEvent.setup();
        render(
            <FormFieldRoot>
                <Field.Control />
                <ControlWithOwnError id="start" error={START_ERROR} />
                <ControlWithOwnError id="end" error={END_ERROR} />
                <SharedErrors />
            </FormFieldRoot>,
        );

        const control = screen.getByRole('textbox');
        const sharedErrors = screen.getByText(/^Errors:/);
        const reportStartButton = screen.getByRole('button', { name: 'Report start' });
        const reportEndButton = screen.getByRole('button', { name: 'Report end' });
        const clearEndButton = screen.getByRole('button', { name: 'Clear end' });

        await user.click(reportStartButton);
        await user.click(reportEndButton);
        expect(sharedErrors).toHaveTextContent(`Errors: ${START_ERROR} ${END_ERROR}`);

        await user.click(clearEndButton);
        expect(sharedErrors).toHaveTextContent(`Errors: ${START_ERROR}`);
        expect(control).toHaveAttribute('aria-invalid', 'true');
    });

    it('is invalid without an error of its control with invalid', () => {
        render(
            <FormFieldRoot invalid>
                <Field.Control />
            </FormFieldRoot>,
        );

        const control = screen.getByRole('textbox');

        expect(control).toHaveAttribute('aria-invalid', 'true');
    });
});
