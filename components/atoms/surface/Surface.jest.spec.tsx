// Generated from Surface.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, type ComponentProps } from 'react';
import { runAxe } from '@/utils/run-axe';
import { Surface } from './Surface';
import css from './Surface.module.scss';

const CONTENT = 'Some content on a surface.';

function Anchor(props: Readonly<ComponentProps<'a'>>) {
    const { children, ...rest } = props;

    return <a {...rest}>{children}</a>;
}

describe('Surface', () => {
    it('renders a div by default', () => {
        render(<Surface>{CONTENT}</Surface>);

        const surface = screen.getByText(CONTENT);

        expect(surface.tagName).toBe('DIV');
    });

    it('renders the render element', () => {
        render(
            <Surface render={<section />} aria-label="Details">
                {CONTENT}
            </Surface>,
        );

        const surface = screen.getByRole('region', { name: 'Details' });

        expect(surface.tagName).toBe('SECTION');
    });

    it('takes the surface look', () => {
        render(<Surface>{CONTENT}</Surface>);

        const surface = screen.getByText(CONTENT);

        expect(surface).toHaveClass(css.surface);
    });

    it('takes the sm padding with padding sm', () => {
        render(<Surface padding="sm">{CONTENT}</Surface>);

        const surface = screen.getByText(CONTENT);

        expect(surface).toHaveClass(css['padding-sm']);
    });

    it('takes the md padding by default', () => {
        render(<Surface>{CONTENT}</Surface>);

        const surface = screen.getByText(CONTENT);

        expect(surface).toHaveClass(css['padding-md']);
    });

    it('takes the lg padding with padding lg', () => {
        render(<Surface padding="lg">{CONTENT}</Surface>);

        const surface = screen.getByText(CONTENT);

        expect(surface).toHaveClass(css['padding-lg']);
    });

    it('takes no padding with padding none', () => {
        render(<Surface padding="none">{CONTENT}</Surface>);

        const surface = screen.getByText(CONTENT);

        expect(surface).toHaveClass(css['padding-none']);
    });

    it('passes its props on to the element', () => {
        render(
            <Surface id="details" className="extra">
                {CONTENT}
            </Surface>,
        );

        const surface = screen.getByText(CONTENT);

        expect(surface).toHaveAttribute('id', 'details');
        expect(surface).toHaveClass(css.surface, 'extra');
    });

    it('passes its ref on to the div', () => {
        const ref = createRef<HTMLDivElement>();

        render(<Surface ref={ref}>{CONTENT}</Surface>);

        const surface = screen.getByText(CONTENT);

        expect(ref.current).toBe(surface);
    });

    it('passes its ref on to the render element', () => {
        const ref = createRef<HTMLDivElement>();

        render(
            <Surface render={<section />} ref={ref} aria-label="Details">
                {CONTENT}
            </Surface>,
        );

        const surface = screen.getByRole('region', { name: 'Details' });

        expect(ref.current).toBe(surface);
    });

    it('renders a list item with an li render element', () => {
        render(
            <ul>
                <Surface render={<li />}>{CONTENT}</Surface>
            </ul>,
        );

        const surface = screen.getByRole('listitem');

        expect(surface.tagName).toBe('LI');
    });

    it('renders a component as the render element', () => {
        render(<Surface render={<Anchor href="https://example.com" />}>{CONTENT}</Surface>);

        const surface = screen.getByRole('link');

        expect(surface).toHaveAttribute('href', 'https://example.com');
        expect(surface).toHaveTextContent(CONTENT);
    });

    it('passes its props on to the render element', () => {
        render(
            <Surface render={<article />} id="details">
                {CONTENT}
            </Surface>,
        );

        const surface = screen.getByRole('article');

        expect(surface).toHaveAttribute('id', 'details');
    });

    it("lets the render element's props win", () => {
        render(
            <Surface render={<article id="rendered" />} id="own">
                {CONTENT}
            </Surface>,
        );

        const surface = screen.getByRole('article');

        expect(surface).toHaveAttribute('id', 'rendered');
    });

    it("lets the render element's children win", () => {
        render(<Surface render={<article>Rendered content</article>}>Own content</Surface>);

        const surface = screen.getByRole('article');

        expect(surface).toHaveTextContent('Rendered content');
        expect(surface).not.toHaveTextContent('Own content');
    });

    it("merges its class names with the render element's", () => {
        render(
            <Surface render={<article className="rendered" />} className="own">
                {CONTENT}
            </Surface>,
        );

        const surface = screen.getByRole('article');

        expect(surface).toHaveClass(css.surface, 'own', 'rendered');
    });

    it("merges its styles with the render element's", () => {
        render(
            <Surface render={<article style={{ color: 'red' }} />} style={{ margin: '4px' }}>
                {CONTENT}
            </Surface>,
        );

        const surface = screen.getByRole('article');

        expect(surface).toHaveStyle({ color: 'rgb(255, 0, 0)', margin: '4px' });
    });

    it("calls its event handler and the render element's", async () => {
        const user = userEvent.setup();
        const onClickOwn = jest.fn();
        const onClickRendered = jest.fn();

        render(
            <Surface render={<button type="button" onClick={onClickRendered} />} onClick={onClickOwn}>
                {CONTENT}
            </Surface>,
        );

        const surface = screen.getByRole('button');

        await user.click(surface);

        expect(onClickOwn).toHaveBeenCalledTimes(1);
        expect(onClickRendered).toHaveBeenCalledTimes(1);
    });

    it("keeps the render element's own ref", () => {
        const ref = createRef<HTMLElement>();

        render(<Surface render={<article ref={ref} />}>{CONTENT}</Surface>);

        const surface = screen.getByRole('article');

        expect(ref.current).toBe(surface);
    });

    it("keeps its ref and the render element's", () => {
        const ownRef = createRef<HTMLDivElement>();
        const renderedRef = createRef<HTMLElement>();

        render(
            <Surface render={<article ref={renderedRef} />} ref={ownRef}>
                {CONTENT}
            </Surface>,
        );

        const surface = screen.getByRole('article');

        expect(ownRef.current).toBe(surface);
        expect(renderedRef.current).toBe(surface);
    });

    it("calls its callback ref and the render element's", () => {
        const ownRef = jest.fn();
        const renderedRef = jest.fn();

        render(
            <Surface render={<article ref={renderedRef} />} ref={ownRef}>
                {CONTENT}
            </Surface>,
        );

        const surface = screen.getByRole('article');

        expect(ownRef).toHaveBeenCalledWith(surface);
        expect(renderedRef).toHaveBeenCalledWith(surface);
    });

    it('calls its callback ref with null once removed', () => {
        const ownRef = jest.fn();
        const renderedRef = createRef<HTMLElement>();
        const { unmount } = render(
            <Surface render={<article ref={renderedRef} />} ref={ownRef}>
                {CONTENT}
            </Surface>,
        );

        unmount();

        expect(ownRef).toHaveBeenLastCalledWith(null);
    });

    it("calls its callback ref's own cleanup once removed", () => {
        const cleanup = jest.fn();
        const ownRef = jest.fn(() => cleanup);
        const renderedRef = createRef<HTMLElement>();
        const { unmount } = render(
            <Surface render={<article ref={renderedRef} />} ref={ownRef}>
                {CONTENT}
            </Surface>,
        );

        unmount();

        expect(cleanup).toHaveBeenCalledTimes(1);
        expect(ownRef).not.toHaveBeenCalledWith(null);
    });

    it('has no accessibility violations', async () => {
        render(<Surface>{CONTENT}</Surface>);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
