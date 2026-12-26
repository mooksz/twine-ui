// Generated from Blockquote.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen, within } from '@testing-library/react';
import { runAxe } from '@/utils/run-axe';
import { Blockquote } from './Blockquote';
import css from './Blockquote.module.scss';

const QUOTE = 'A short quote that someone said about the product.';

const ATTRIBUTION = 'Jane Doe, customer';

const SOURCE = 'https://example.com/reviews';

describe('Blockquote', () => {
    it('renders the quote in a blockquote', () => {
        render(<Blockquote>{QUOTE}</Blockquote>);

        const blockquote = screen.getByRole('blockquote');

        expect(blockquote).toHaveTextContent(QUOTE);
        expect(blockquote).toHaveClass(css.quote);
    });

    it('captions the figure with its attribution', () => {
        render(<Blockquote attribution={ATTRIBUTION}>{QUOTE}</Blockquote>);

        const figure = screen.getByRole('figure');
        const blockquote = screen.getByRole('blockquote');
        const caption = within(figure).getByText(ATTRIBUTION);

        expect(figure).toContainElement(blockquote);
        expect(caption.tagName).toBe('FIGCAPTION');
        expect(caption).toHaveClass(css.attribution);
    });

    it('has no caption without an attribution', () => {
        render(<Blockquote>{QUOTE}</Blockquote>);

        const figure = screen.getByRole('figure');
        const blockquote = screen.getByRole('blockquote');

        expect(figure.children).toHaveLength(1);
        expect(figure).toContainElement(blockquote);
    });

    it('passes its source on to the blockquote', () => {
        render(<Blockquote cite={SOURCE}>{QUOTE}</Blockquote>);

        const blockquote = screen.getByRole('blockquote');

        expect(blockquote).toHaveAttribute('cite', SOURCE);
    });

    it('loses its bottom margin with noMarginBottom', () => {
        render(<Blockquote noMarginBottom>{QUOTE}</Blockquote>);

        const figure = screen.getByRole('figure');

        expect(figure).toHaveClass(css['no-margin-bottom']);
    });

    it('passes its props on to the figure', () => {
        render(
            <Blockquote id="review" className="extra">
                {QUOTE}
            </Blockquote>,
        );

        const figure = screen.getByRole('figure');

        expect(figure).toHaveAttribute('id', 'review');
        expect(figure).toHaveClass(css.blockquote, 'extra');
    });

    it('has no accessibility violations', async () => {
        render(
            <Blockquote cite={SOURCE} attribution={ATTRIBUTION}>
                {QUOTE}
            </Blockquote>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
