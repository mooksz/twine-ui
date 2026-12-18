import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { ReducedMotion } from './ReducedMotion';

afterEach(() => {
    document.head.replaceChildren();
});

describe('ReducedMotion', () => {
    it('applies the styles for reduced motion only while it is on the page', () => {
        const style = document.createElement('style');
        style.textContent = '@media (prefers-reduced-motion: reduce) { .box { animation: none; } }';
        document.head.append(style);
        const rule = style.sheet!.cssRules[0] as CSSMediaRule;

        const { unmount } = render(<ReducedMotion>Content</ReducedMotion>);

        const content = screen.getByText('Content');

        expect(content).toBeInTheDocument();
        expect(rule.media.mediaText).toBe('all');

        unmount();

        expect(rule.media.mediaText).toBe('(prefers-reduced-motion: reduce)');
    });
});
