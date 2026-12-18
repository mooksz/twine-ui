// Generated from force-reduced-motion.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { forceReducedMotion } from './force-reduced-motion';

const STYLES = `
    @layer atoms {
        @media (prefers-reduced-motion: reduce) { .box { animation: none; } }
        @media (width < 576px) { .box { color: red; } }
    }
    @media (prefers-reduced-motion: reduce) { .box { transition: none; } }
    @font-face { font-family: Example; src: url('example.woff2'); }
`;

function addStyles() {
    const style = document.createElement('style');
    style.textContent = STYLES;
    document.head.append(style);

    const [layer, media] = style.sheet!.cssRules;
    const [mediaInLayer, otherMedia] = (layer as CSSLayerBlockRule).cssRules;

    return [mediaInLayer, media, otherMedia] as CSSMediaRule[];
}

afterEach(() => {
    document.head.replaceChildren();
});

describe('forceReducedMotion', () => {
    it('always applies the styles for reduced motion, also inside a layer, and no others', () => {
        const [mediaInLayer, media, otherMedia] = addStyles();

        forceReducedMotion();

        expect(mediaInLayer.media.mediaText).toBe('all');
        expect(media.media.mediaText).toBe('all');
        expect(otherMedia.media.mediaText).toBe('(width < 576px)');
    });

    it('leaves it to the visitor again once undone', () => {
        const [mediaInLayer, media] = addStyles();

        const undo = forceReducedMotion();
        undo();

        expect(mediaInLayer.media.mediaText).toBe('(prefers-reduced-motion: reduce)');
        expect(media.media.mediaText).toBe('(prefers-reduced-motion: reduce)');
    });
});
