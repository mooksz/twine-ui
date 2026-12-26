// Generated from Heading.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { runAxe } from '@/utils/run-axe';
import { Heading } from './Heading';
import css from './Heading.module.scss';

const TITLE = 'Section title';

describe('Heading', () => {
    it.each([1, 2, 3, 4, 5, 6] as const)('renders level %i as its own heading element', level => {
        render(<Heading level={level}>{TITLE}</Heading>);

        const heading = screen.getByRole('heading', { name: TITLE });

        expect(heading.tagName).toBe(`H${level}`);
    });

    it('looks like its level by default', () => {
        render(<Heading level={2}>{TITLE}</Heading>);

        const heading = screen.getByRole('heading', { name: TITLE });

        expect(heading).toHaveClass(css['size-2']);
    });

    it('takes the look of its size without changing the element', () => {
        render(
            <Heading level={2} size={4}>
                {TITLE}
            </Heading>,
        );

        const heading = screen.getByRole('heading', { name: TITLE, level: 2 });

        expect(heading).toHaveClass(css['size-4']);
        expect(heading).not.toHaveClass(css['size-2']);
    });

    it('loses its bottom margin with noMarginBottom', () => {
        render(
            <Heading level={2} noMarginBottom>
                {TITLE}
            </Heading>,
        );

        const heading = screen.getByRole('heading', { name: TITLE });

        expect(heading).toHaveClass(css['no-margin-bottom']);
    });

    it('passes its props on to the element', () => {
        render(
            <Heading level={1} id="page-title" className="extra">
                {TITLE}
            </Heading>,
        );

        const heading = screen.getByRole('heading', { name: TITLE });

        expect(heading).toHaveAttribute('id', 'page-title');
        expect(heading).toHaveClass(css.heading, 'extra');
    });

    it('has no accessibility violations', async () => {
        render(<Heading level={2}>{TITLE}</Heading>);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
