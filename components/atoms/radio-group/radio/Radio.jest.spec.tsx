// Generated from Radio.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { Field } from '@base-ui/react/field';
import { RadioGroup } from '@base-ui/react/radio-group';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from '@jest/globals';
import { Radio } from './Radio';

const LABEL = 'Express';

describe('Radio', () => {
    it('is a radio named by its label, selected by clicking the label', async () => {
        const user = userEvent.setup();
        render(
            <Field.Root>
                <RadioGroup>
                    <Radio label={LABEL} value="express" />
                </RadioGroup>
            </Field.Root>,
        );

        const radio = screen.getByRole('radio', { name: LABEL });
        const label = screen.getByText(LABEL);

        await user.click(label);

        expect(radio).toBeChecked();
    });

    it("can't be selected while disabled", async () => {
        const user = userEvent.setup();
        render(
            <Field.Root>
                <RadioGroup>
                    <Radio label={LABEL} value="express" disabled />
                </RadioGroup>
            </Field.Root>,
        );

        const radio = screen.getByRole('radio', { name: LABEL });
        const label = screen.getByText(LABEL);

        await user.click(radio);
        await user.click(label);

        expect(radio).toHaveAttribute('aria-disabled', 'true');
        expect(radio).not.toBeChecked();
    });
});
