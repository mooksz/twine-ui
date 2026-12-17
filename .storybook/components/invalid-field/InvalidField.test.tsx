import { Field } from '@base-ui/react/field';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { InvalidField } from './InvalidField';

describe('InvalidField', () => {
    it('marks the control inside it invalid', () => {
        render(
            <InvalidField>
                <Field.Control aria-label="Email address" />
            </InvalidField>,
        );

        const control = screen.getByRole('textbox', { name: 'Email address' });

        expect(control).toHaveAttribute('aria-invalid', 'true');
    });
});
