// Generated from Container.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { runAxe } from '@/utils/run-axe';
import { Container } from './Container';
import css from './Container.module.scss';

describe('Container', () => {
    it('renders its content in the container', () => {
        render(<Container>Content</Container>);

        const container = screen.getByText('Content');

        expect(container).toHaveClass(css.container);
    });

    it('renders element content directly in the container', () => {
        render(
            <Container>
                <h2>About us</h2>
            </Container>,
        );

        const heading = screen.getByRole('heading', { name: 'About us' });

        expect(heading.parentElement).toHaveClass(css.container);
    });

    it('renders the render element', () => {
        render(<Container render={<main />}>Content</Container>);

        const container = screen.getByRole('main');

        expect(container).toHaveClass(css.container);
    });

    it('passes its own props on to the element', () => {
        render(
            <Container id="intro" className="extra">
                Content
            </Container>,
        );

        const container = screen.getByText('Content');

        expect(container).toHaveAttribute('id', 'intro');
        expect(container).toHaveClass(css.container, 'extra');
    });

    it("merges its class names with the render element's", () => {
        render(
            <Container render={<main className="rendered" />} className="own">
                Content
            </Container>,
        );

        const container = screen.getByRole('main');

        expect(container).toHaveClass(css.container, 'own', 'rendered');
    });

    it("keeps its ref and the render element's", () => {
        const ownRef = createRef<HTMLDivElement>();
        const renderedRef = createRef<HTMLElement>();

        render(
            <Container render={<main ref={renderedRef} />} ref={ownRef}>
                Content
            </Container>,
        );

        const container = screen.getByRole('main');

        expect(ownRef.current).toBe(container);
        expect(renderedRef.current).toBe(container);
    });

    it('has no accessibility violations', async () => {
        render(<Container>Content</Container>);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
