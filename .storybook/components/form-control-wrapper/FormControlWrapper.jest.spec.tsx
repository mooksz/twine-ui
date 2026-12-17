// Generated from FormControlWrapper.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from '@jest/globals';
import { FormControlWrapper } from './FormControlWrapper';
import css from './FormControlWrapper.module.scss';

describe('FormControlWrapper', () => {
    it('renders its content as wide as a form control', () => {
        render(
            <FormControlWrapper>
                <input aria-label="Email address" />
            </FormControlWrapper>,
        );

        const input = screen.getByRole('textbox', { name: 'Email address' });

        expect(input.parentElement).toHaveClass(css['form-control-wrapper']);
    });
});
