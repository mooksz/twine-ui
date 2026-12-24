import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { runAxe } from '@/utils/run-axe';
import { FormFieldRow } from './FormFieldRow';
import css from './FormFieldRow.module.scss';

describe('FormFieldRow', () => {
    it('lays out its content on the field grid', () => {
        render(<FormFieldRow>Content</FormFieldRow>);

        const formFieldRow = screen.getByText('Content');

        expect(formFieldRow).toHaveClass(css['form-field-row']);
    });

    it('passes its own props on to the element', () => {
        render(
            <FormFieldRow id="contact" aria-label="Contact" className="extra">
                Content
            </FormFieldRow>,
        );

        const formFieldRow = screen.getByText('Content');

        expect(formFieldRow).toHaveAttribute('id', 'contact');
        expect(formFieldRow).toHaveAttribute('aria-label', 'Contact');
        expect(formFieldRow).toHaveClass(css['form-field-row'], 'extra');
    });

    it('has no accessibility violations', async () => {
        render(<FormFieldRow>Content</FormFieldRow>);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
