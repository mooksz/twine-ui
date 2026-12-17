// Generated from strip-story-helpers.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { stripStoryHelpers } from './strip-story-helpers';

describe('stripStoryHelpers', () => {
    it('removes an omitted helper with its content', () => {
        const html = '<p data-story-helper="omit">Explanation <b>here</b></p><button>Save</button>';

        expect(stripStoryHelpers(html)).toBe('<button>Save</button>');
    });

    it('unwraps a helper, keeping its content', () => {
        const html = '<div data-story-helper="unwrap"><button>Save</button> text</div>';

        expect(stripStoryHelpers(html)).toBe('<button>Save</button> text');
    });

    it('unwraps nested helpers and omits a helper inside one', () => {
        const html =
            '<section data-story-helper="unwrap"><h2 data-story-helper="omit">Sizes</h2>' +
            '<figure data-story-helper="unwrap"><button>Save</button>' +
            '<figcaption data-story-helper="omit">small</figcaption></figure></section>';

        expect(stripStoryHelpers(html)).toBe('<button>Save</button>');
    });

    it('keeps HTML without helpers as it is', () => {
        const html = '<div class="card" data-state="open"><button>Save</button></div>';

        expect(stripStoryHelpers(html)).toBe(html);
    });
});
