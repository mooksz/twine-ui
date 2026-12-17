// Generated from ExampleGroup.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from '@jest/globals';
import { ExampleGroup } from './ExampleGroup';
import css from './ExampleGroup.module.scss';

describe('ExampleGroup', () => {
    it('heads its examples with its title', () => {
        render(
            <ExampleGroup title="with icon">
                <p>Example</p>
            </ExampleGroup>,
        );

        const title = screen.getByRole('heading', { level: 2, name: 'with icon' });
        const group = title.parentElement;
        const example = screen.getByText('Example');

        expect(group).toContainElement(example);
    });

    it('leaves the heading out without a title', () => {
        render(
            <ExampleGroup>
                <p>Example</p>
            </ExampleGroup>,
        );

        const title = screen.queryByRole('heading');

        expect(title).not.toBeInTheDocument();
    });

    it('lines its examples up side by side by default', () => {
        render(
            <ExampleGroup>
                <p>Example</p>
            </ExampleGroup>,
        );

        const example = screen.getByText('Example');

        expect(example.parentElement).toHaveClass(css.examples, css['side-by-side']);
    });

    it('stacks its examples below each other with the stacked layout', () => {
        render(
            <ExampleGroup layout="stacked">
                <p>Example in running text</p>
            </ExampleGroup>,
        );

        const example = screen.getByText('Example in running text');

        expect(example.parentElement).toHaveClass(css.examples, css.stacked);
    });

    it('stacks its examples at the full width with the full-width layout', () => {
        render(
            <ExampleGroup layout="full-width">
                <p>Grid row</p>
            </ExampleGroup>,
        );

        const content = screen.getByText('Grid row');

        expect(content.parentElement).toHaveClass(css.examples, css['full-width']);
    });
});
