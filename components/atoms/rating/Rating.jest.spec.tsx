// Generated from Rating.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { runAxe } from '@/utils/run-axe';
import { Rating } from './Rating';
import css from './Rating.module.scss';

describe('Rating', () => {
    it('tells screen readers the score out of five', () => {
        render(<Rating value={4} />);

        const rating = screen.getByRole('img');

        expect(rating).toHaveAccessibleName('4 out of 5 stars');
    });

    it("writes a decimal score the way the site's language does", () => {
        render(<Rating value={4.9} />);

        const rating = screen.getByRole('img');

        expect(rating).toHaveAccessibleName('4.9 out of 5 stars');
    });

    it('fills the stars of its score, rounded to a whole star, out of five', () => {
        render(<Rating value={3.6} />);

        const rating = screen.getByRole('img');
        const stars = [...rating.querySelectorAll('svg')];

        expect(stars).toHaveLength(5);
        expect(stars[0]).toHaveClass(css.filled);
        expect(stars[1]).toHaveClass(css.filled);
        expect(stars[2]).toHaveClass(css.filled);
        expect(stars[3]).toHaveClass(css.filled);
        expect(stars[4]).not.toHaveClass(css.filled);
    });

    it('passes its props on to the element', () => {
        render(<Rating value={5} id="score" className="extra" />);

        const rating = screen.getByRole('img');

        expect(rating).toHaveAttribute('id', 'score');
        expect(rating).toHaveClass(css.rating, 'extra');
    });

    it('has no accessibility violations', async () => {
        render(<Rating value={4} />);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
