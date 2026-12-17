// Generated from Text.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import type { ComponentProps } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from '@jest/globals';
import { Text } from './Text';
import css from './Text.module.scss';

const CONTENT = 'A short paragraph of body text.';
const DEFAULT_CONTENT = 'Default content';

function DefaultContent(props: Readonly<ComponentProps<'span'>>) {
    const { children, ...rest } = props;

    return <span {...rest}>{children ?? DEFAULT_CONTENT}</span>;
}

describe('Text', () => {
    it('renders a paragraph', () => {
        render(<Text>{CONTENT}</Text>);

        const paragraph = screen.getByRole('paragraph');

        expect(paragraph).toHaveTextContent(CONTENT);
    });

    it('takes the medium size by default', () => {
        render(<Text>{CONTENT}</Text>);

        const paragraph = screen.getByRole('paragraph');

        expect(paragraph).toHaveClass(css['size-md']);
    });

    it.each(['lg', 'md', 'sm'] as const)('takes the look of size %s', size => {
        render(<Text size={size}>{CONTENT}</Text>);

        const paragraph = screen.getByRole('paragraph');

        expect(paragraph).toHaveClass(css[`size-${size}`]);
    });

    it('takes the muted color with muted', () => {
        render(<Text muted>{CONTENT}</Text>);

        const paragraph = screen.getByRole('paragraph');

        expect(paragraph).toHaveClass(css.muted);
    });

    it('loses its bottom margin with noMarginBottom', () => {
        render(<Text noMarginBottom>{CONTENT}</Text>);

        const paragraph = screen.getByRole('paragraph');

        expect(paragraph).toHaveClass(css['no-margin-bottom']);
    });

    it('renders the render element', () => {
        render(<Text render={<span />}>{CONTENT}</Text>);

        const text = screen.getByText(CONTENT);

        expect(text.tagName).toBe('SPAN');
        expect(text).toHaveClass(css.text);
    });

    it("renders the render element's children", () => {
        render(<Text render={<span>{CONTENT}</span>} />);

        const text = screen.getByText(CONTENT);

        expect(text.tagName).toBe('SPAN');
    });

    it('renders nothing without children', () => {
        const { container } = render(<Text />);

        expect(container).toBeEmptyDOMElement();
    });

    it('renders nothing with an empty list as children', () => {
        const { container } = render(<Text>{[]}</Text>);

        expect(container).toBeEmptyDOMElement();
    });

    it('renders 0 as its content', () => {
        render(<Text>{0}</Text>);

        const paragraph = screen.getByRole('paragraph');

        expect(paragraph).toHaveTextContent('0');
    });

    it('renders the render element without children', () => {
        const { container } = render(<Text render={<span />} />);

        expect(container).not.toBeEmptyDOMElement();
    });

    it('renders a render component that brings its own content', () => {
        render(<Text render={<DefaultContent />} />);

        const text = screen.getByText(DEFAULT_CONTENT);

        expect(text).toHaveClass(css.text);
    });

    it('passes its props on to the element', () => {
        render(
            <Text id="intro" className="extra">
                {CONTENT}
            </Text>,
        );

        const paragraph = screen.getByRole('paragraph');

        expect(paragraph).toHaveAttribute('id', 'intro');
        expect(paragraph).toHaveClass(css.text, 'extra');
    });
});
