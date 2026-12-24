// Generated from start-viewport.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import type { API } from 'storybook/manager-api';
import { registerStartViewport } from './start-viewport';

type OpenStoryOptions = { id: string; startViewport?: string };

/** Stands in for Storybook: opens stories and docs pages, and keeps the size chosen in the viewport menu. */
function startStorybook() {
    const listeners = new Map<string, (entry: unknown) => void>();
    let globals: Record<string, unknown> = { viewport: { isRotated: false } };

    function updateGlobals(newGlobals: Record<string, unknown>) {
        globals = { ...globals, ...newGlobals };
    }

    registerStartViewport({
        on: (event: string, listener: (entry: unknown) => void) => listeners.set(event, listener),
        getUserGlobals: () => globals,
        updateGlobals,
    } as unknown as API);

    return {
        openStory: ({ id, startViewport }: OpenStoryOptions) =>
            listeners.get('storyPrepared')?.({ id, parameters: { startViewport } }),
        openDocs: (id: string) => listeners.get('docsPrepared')?.({ id, parameters: {} }),
        pickViewport: (value: string) => updateGlobals({ viewport: { value, isRotated: false } }),
        getViewport: () => globals.viewport,
    };
}

afterEach(() => {
    sessionStorage.clear();
});

describe('registerStartViewport', () => {
    it('opens a story at its startViewport', () => {
        const storybook = startStorybook();

        storybook.openStory({ id: 'stacked', startViewport: 'phablet' });

        expect(storybook.getViewport()).toEqual({ value: 'phablet', isRotated: false });
    });

    it('keeps a size picked after that when the open story updates', () => {
        const storybook = startStorybook();

        storybook.openStory({ id: 'stacked', startViewport: 'phablet' });
        storybook.pickViewport('desktop');
        storybook.openStory({ id: 'stacked', startViewport: 'phablet' });

        expect(storybook.getViewport()).toEqual({ value: 'desktop', isRotated: false });
    });

    it('leaves the size alone in stories without a startViewport', () => {
        const storybook = startStorybook();

        storybook.openStory({ id: 'default' });
        storybook.pickViewport('tablet');
        storybook.openStory({ id: 'footer' });

        expect(storybook.getViewport()).toEqual({ value: 'tablet', isRotated: false });
    });

    it('goes back to the size from before, also after several stories with a startViewport', () => {
        const storybook = startStorybook();

        storybook.openStory({ id: 'default' });
        storybook.pickViewport('tablet');
        storybook.openStory({ id: 'stacked', startViewport: 'phablet' });
        storybook.pickViewport('desktop');
        storybook.openStory({ id: 'stacked-empty', startViewport: 'phone' });
        storybook.openStory({ id: 'footer' });

        expect(storybook.getViewport()).toEqual({ value: 'tablet', isRotated: false });
    });

    it('goes back to the size from before on a docs page', () => {
        const storybook = startStorybook();

        storybook.openStory({ id: 'default' });
        storybook.pickViewport('tablet');
        storybook.openStory({ id: 'stacked', startViewport: 'phablet' });
        storybook.openDocs('docs');

        expect(storybook.getViewport()).toEqual({ value: 'tablet', isRotated: false });
    });

    it('goes back to the size from before after a reload', () => {
        const storybook = startStorybook();
        storybook.openStory({ id: 'default' });
        storybook.pickViewport('tablet');
        storybook.openStory({ id: 'stacked', startViewport: 'phablet' });

        const reloadedStorybook = startStorybook();
        reloadedStorybook.openStory({ id: 'stacked', startViewport: 'phablet' });
        reloadedStorybook.openStory({ id: 'footer' });

        expect(reloadedStorybook.getViewport()).toEqual({ value: 'tablet', isRotated: false });
    });

    it('goes back to no set size after a direct link, whose URL already holds a size', () => {
        const storybook = startStorybook();
        storybook.pickViewport('phablet');

        storybook.openStory({ id: 'stacked', startViewport: 'phablet' });
        storybook.openStory({ id: 'footer' });

        expect(storybook.getViewport()).toEqual({ isRotated: false });
    });

    it('keeps the size in the URL of a direct link to a story without a startViewport', () => {
        const storybook = startStorybook();
        storybook.openStory({ id: 'stacked', startViewport: 'phablet' });

        const newStorybook = startStorybook();
        newStorybook.pickViewport('laptop');
        newStorybook.openStory({ id: 'footer' });

        expect(newStorybook.getViewport()).toEqual({ value: 'laptop', isRotated: false });
    });
});
