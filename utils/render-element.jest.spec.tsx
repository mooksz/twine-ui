// Generated from render-element.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, type ComponentProps } from 'react';
import { describe, expect, it } from '@jest/globals';
import { renderElement, type RenderElementProps } from './render-element';

function Box(props: Readonly<RenderElementProps<'div'>>) {
    return renderElement({ defaultTagName: 'div', props });
}

function Anchor(props: Readonly<ComponentProps<'a'>>) {
    const { children, ...rest } = props;

    return <a {...rest}>{children}</a>;
}

describe('renderElement', () => {
    it('renders the default tag without a render element', () => {
        render(<Box>Content</Box>);

        const box = screen.getByText('Content');

        expect(box.tagName).toBe('DIV');
    });

    it('passes the props on to the default tag', () => {
        render(<Box id="intro">Content</Box>);

        const box = screen.getByText('Content');

        expect(box).toHaveAttribute('id', 'intro');
    });

    it('renders the render element instead of the default tag', () => {
        render(
            <ul>
                <Box render={<li />}>Content</Box>
            </ul>,
        );

        const listItem = screen.getByRole('listitem');

        expect(listItem).toHaveTextContent('Content');
    });

    it('renders a component as the render element', () => {
        render(<Box render={<Anchor href="https://example.com" />}>Content</Box>);

        const link = screen.getByRole('link');

        expect(link).toHaveAttribute('href', 'https://example.com');
        expect(link).toHaveTextContent('Content');
    });

    it('passes the props on to the render element', () => {
        render(
            <ul>
                <Box render={<li />} id="intro">
                    Content
                </Box>
            </ul>,
        );

        const listItem = screen.getByRole('listitem');

        expect(listItem).toHaveAttribute('id', 'intro');
    });

    it("lets the render element's props win", () => {
        render(
            <ul>
                <Box render={<li id="rendered" />} id="own">
                    Content
                </Box>
            </ul>,
        );

        const listItem = screen.getByRole('listitem');

        expect(listItem).toHaveAttribute('id', 'rendered');
    });

    it("lets the render element's children win", () => {
        render(
            <ul>
                <Box render={<li>Rendered content</li>}>Own content</Box>
            </ul>,
        );

        const listItem = screen.getByRole('listitem');

        expect(listItem).toHaveTextContent('Rendered content');
        expect(listItem).not.toHaveTextContent('Own content');
    });

    it('merges both class names', () => {
        render(
            <ul>
                <Box render={<li className="rendered" />} className="own">
                    Content
                </Box>
            </ul>,
        );

        const listItem = screen.getByRole('listitem');

        expect(listItem).toHaveClass('own', 'rendered');
    });

    it('merges both styles', () => {
        render(
            <ul>
                <Box render={<li style={{ color: 'red' }} />} style={{ margin: '4px' }}>
                    Content
                </Box>
            </ul>,
        );

        const listItem = screen.getByRole('listitem');

        expect(listItem).toHaveStyle({ color: 'rgb(255, 0, 0)', margin: '4px' });
    });

    it('calls both event handlers', async () => {
        const user = userEvent.setup();
        const onClickOwn = jest.fn();
        const onClickRendered = jest.fn();

        render(
            <Box render={<button type="button" onClick={onClickRendered} />} onClick={onClickOwn}>
                Content
            </Box>,
        );

        const button = screen.getByRole('button');

        await user.click(button);

        expect(onClickOwn).toHaveBeenCalledOnce();
        expect(onClickRendered).toHaveBeenCalledOnce();
    });

    it('passes its ref on to the default tag', () => {
        const ref = createRef<HTMLDivElement>();

        render(<Box ref={ref}>Content</Box>);

        const box = screen.getByText('Content');

        expect(ref.current).toBe(box);
    });

    it('passes its ref on to the render element', () => {
        const ref = createRef<HTMLElement>();

        render(
            <ul>
                <Box render={<li />} ref={ref}>
                    Content
                </Box>
            </ul>,
        );

        const listItem = screen.getByRole('listitem');

        expect(ref.current).toBe(listItem);
    });

    it("keeps the render element's own ref", () => {
        const ref = createRef<HTMLLIElement>();

        render(
            <ul>
                <Box render={<li ref={ref} />}>Content</Box>
            </ul>,
        );

        const listItem = screen.getByRole('listitem');

        expect(ref.current).toBe(listItem);
    });

    it('keeps both refs', () => {
        const ownRef = createRef<HTMLElement>();
        const renderedRef = createRef<HTMLLIElement>();

        render(
            <ul>
                <Box render={<li ref={renderedRef} />} ref={ownRef}>
                    Content
                </Box>
            </ul>,
        );

        const listItem = screen.getByRole('listitem');

        expect(ownRef.current).toBe(listItem);
        expect(renderedRef.current).toBe(listItem);
    });

    it('calls both callback refs with the element', () => {
        const ownRef = jest.fn();
        const renderedRef = jest.fn();

        render(
            <ul>
                <Box render={<li ref={renderedRef} />} ref={ownRef}>
                    Content
                </Box>
            </ul>,
        );

        const listItem = screen.getByRole('listitem');

        expect(ownRef).toHaveBeenCalledWith(listItem);
        expect(renderedRef).toHaveBeenCalledWith(listItem);
    });

    it('calls a callback ref with null once removed', () => {
        const ownRef = jest.fn();
        const renderedRef = createRef<HTMLLIElement>();
        const { unmount } = render(
            <ul>
                <Box render={<li ref={renderedRef} />} ref={ownRef}>
                    Content
                </Box>
            </ul>,
        );

        unmount();

        expect(ownRef).toHaveBeenLastCalledWith(null);
    });

    it("calls a callback ref's own cleanup once removed", () => {
        const cleanup = jest.fn();
        const ownRef = jest.fn<(element: HTMLElement | null) => () => void>(() => cleanup);
        const renderedRef = createRef<HTMLLIElement>();
        const { unmount } = render(
            <ul>
                <Box render={<li ref={renderedRef} />} ref={ownRef}>
                    Content
                </Box>
            </ul>,
        );

        unmount();

        expect(cleanup).toHaveBeenCalledOnce();
        expect(ownRef).not.toHaveBeenCalledWith(null);
    });
});
