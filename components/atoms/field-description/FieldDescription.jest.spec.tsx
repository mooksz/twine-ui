// Generated from FieldDescription.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from '@jest/globals';
import { FieldDescription } from './FieldDescription';
import css from './FieldDescription.module.scss';

const MESSAGE = 'We only use this for your confirmation.';
const ALIGNS = ['start', 'center', 'end'] as const;

describe('FieldDescription', () => {
    it('renders a start-aligned, normal-size paragraph by default', () => {
        render(<FieldDescription>{MESSAGE}</FieldDescription>);

        const description = screen.getByText(MESSAGE);

        expect(description.tagName).toBe('P');
        expect(description).toHaveClass(css['field-description'], css.start);
        expect(description).not.toHaveClass(css.small);
    });

    it.each(ALIGNS)('aligns the text to the %s', align => {
        render(<FieldDescription align={align}>{MESSAGE}</FieldDescription>);

        const description = screen.getByText(MESSAGE);
        const otherAligns = ALIGNS.filter(other => other !== align);

        expect(description).toHaveClass(css['field-description'], css[align]);
        otherAligns.forEach(other => expect(description).not.toHaveClass(css[other]));
    });

    it('renders smaller text when small', () => {
        render(<FieldDescription small>{MESSAGE}</FieldDescription>);

        const description = screen.getByText(MESSAGE);

        expect(description).toHaveClass(css['field-description'], css.small);
    });

    it('passes its props on to the element, keeping its own classes', () => {
        render(
            <FieldDescription id="email-description" className="extra" align="center" small>
                {MESSAGE}
            </FieldDescription>,
        );

        const description = screen.getByText(MESSAGE);

        expect(description).toHaveAttribute('id', 'email-description');
        expect(description).toHaveClass(css['field-description'], 'extra');
        // align is a (legacy) div attribute too: it must stay a class, not reach the element.
        expect(description).not.toHaveAttribute('align');
        expect(description).not.toHaveAttribute('small');
    });
});
