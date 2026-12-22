// Generated from FormFieldRoot.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { Field } from '@base-ui/react/field';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { use } from 'react';
import { ControlErrorContext } from './control-error-context';
import { FormFieldRoot } from './FormFieldRoot';

const CONTROL_ERROR = 'This date is not available.';

function ControlWithOwnError() {
    const { controlError, setControlError } = use(ControlErrorContext);

    return (
        <>
            <Field.Control />
            <p>Error: {controlError}</p>
            <button type="button" onClick={() => setControlError?.(CONTROL_ERROR)}>
                Report
            </button>
            <button type="button" onClick={() => setControlError?.(undefined)}>
                Clear
            </button>
        </>
    );
}

describe('FormFieldRoot', () => {
    it("shares its control's error and is invalid until the control clears it", async () => {
        const user = userEvent.setup();
        render(
            <FormFieldRoot>
                <ControlWithOwnError />
            </FormFieldRoot>,
        );

        const control = screen.getByRole('textbox');
        const sharedError = screen.getByText(/^Error:/);
        const reportButton = screen.getByRole('button', { name: 'Report' });
        const clearButton = screen.getByRole('button', { name: 'Clear' });

        expect(control).not.toHaveAttribute('aria-invalid');

        await user.click(reportButton);
        expect(sharedError).toHaveTextContent(`Error: ${CONTROL_ERROR}`);
        expect(control).toHaveAttribute('aria-invalid', 'true');

        await user.click(clearButton);
        expect(sharedError).toHaveTextContent(/^Error:$/);
        expect(control).not.toHaveAttribute('aria-invalid');
    });

    it('is invalid without an error of its control with invalid', () => {
        render(
            <FormFieldRoot invalid>
                <ControlWithOwnError />
            </FormFieldRoot>,
        );

        const control = screen.getByRole('textbox');

        expect(control).toHaveAttribute('aria-invalid', 'true');
    });
});
