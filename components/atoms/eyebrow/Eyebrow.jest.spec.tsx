// Generated from Eyebrow.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from '@jest/globals';
import { Eyebrow } from './Eyebrow';
import css from './Eyebrow.module.scss';

const CONTENT = 'Our services';

describe('Eyebrow', () => {
    it('renders a paragraph', () => {
        render(<Eyebrow>{CONTENT}</Eyebrow>);

        const paragraph = screen.getByRole('paragraph');

        expect(paragraph).toHaveTextContent(CONTENT);
    });

    it('takes the eyebrow look', () => {
        render(<Eyebrow>{CONTENT}</Eyebrow>);

        const paragraph = screen.getByRole('paragraph');

        expect(paragraph).toHaveClass(css.eyebrow);
    });

    it('loses its bottom margin with noMarginBottom', () => {
        render(<Eyebrow noMarginBottom>{CONTENT}</Eyebrow>);

        const paragraph = screen.getByRole('paragraph');

        expect(paragraph).toHaveClass(css['no-margin-bottom']);
    });

    it('passes its props on to the paragraph', () => {
        render(
            <Eyebrow id="services" className="extra">
                {CONTENT}
            </Eyebrow>,
        );

        const paragraph = screen.getByRole('paragraph');

        expect(paragraph).toHaveAttribute('id', 'services');
        expect(paragraph).toHaveClass(css.eyebrow, 'extra');
    });

    it('passes its ref on to the paragraph', () => {
        const ref = createRef<HTMLParagraphElement>();

        render(<Eyebrow ref={ref}>{CONTENT}</Eyebrow>);

        const paragraph = screen.getByRole('paragraph');

        expect(ref.current).toBe(paragraph);
    });
});
