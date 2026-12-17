// Generated from LabeledExample.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from '@jest/globals';
import { LabeledExample } from './LabeledExample';
import css from '../form-control-wrapper/FormControlWrapper.module.scss';

describe('LabeledExample', () => {
    it('captions the example with its label', () => {
        render(
            <LabeledExample label="hover">
                <button type="button">Save</button>
            </LabeledExample>,
        );

        const example = screen.getByRole('figure');
        const button = screen.getByRole('button', { name: 'Save' });
        const caption = screen.getByText('hover');

        expect(example).toContainElement(button);
        expect(caption.tagName).toBe('FIGCAPTION');
        expect(example).toContainElement(caption);
    });

    it('keeps the example at its own width by default', () => {
        render(
            <LabeledExample label="hover">
                <button type="button">Save</button>
            </LabeledExample>,
        );

        const button = screen.getByRole('button', { name: 'Save' });

        expect(button.parentElement).not.toHaveClass(css['form-control-wrapper']);
    });

    it('makes the example as wide as a form control with formControl', () => {
        render(
            <LabeledExample label="focus" formControl>
                <input aria-label="Email address" />
            </LabeledExample>,
        );

        const input = screen.getByRole('textbox', { name: 'Email address' });

        expect(input.parentElement).toHaveClass(css['form-control-wrapper']);
    });
});
