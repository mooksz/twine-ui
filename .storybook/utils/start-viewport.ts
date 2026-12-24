import type events from 'storybook/internal/core-events';
import type { API } from 'storybook/manager-api';

type OpenedEntry = { id: string; parameters: { startViewport?: string } };

/** Storybook's own names for these events, written out because Jest can't load the module that exports them. */
const STORY_PREPARED: `${events.STORY_PREPARED}` = 'storyPrepared';
const DOCS_PREPARED: `${events.DOCS_PREPARED}` = 'docsPrepared';

const PREVIOUS_VIEWPORT_KEY = 'start-viewport/previous';
const NO_VIEWPORT = { value: undefined, isRotated: false };

/**
 * Adds the `startViewport` parameter: a story opens at that viewport, one of
 * the options in preview.tsx, and the toolbar's menu can still change it.
 * Opening a story or docs page without it brings back the viewport from before.
 */
export function registerStartViewport(api: API) {
    let openedId: string | undefined;

    function onOpenEntry(entry: OpenedEntry) {
        const { id, parameters } = entry;
        // Storybook also sends the open story again when its code changes.
        if (id === openedId) return;

        const isFirstEntry = openedId === undefined;
        openedId = id;

        // In sessionStorage, so it's still there after a reload.
        const previousViewport = sessionStorage.getItem(PREVIOUS_VIEWPORT_KEY);

        if (parameters.startViewport) {
            if (!previousViewport) {
                // The first story's URL can hold a viewport, but that's one set in this story, not before it.
                const viewport = isFirstEntry ? NO_VIEWPORT : api.getUserGlobals().viewport;
                sessionStorage.setItem(PREVIOUS_VIEWPORT_KEY, JSON.stringify(viewport));
            }

            api.updateGlobals({ viewport: { value: parameters.startViewport, isRotated: false } });
            return;
        }

        sessionStorage.removeItem(PREVIOUS_VIEWPORT_KEY);
        if (previousViewport && !isFirstEntry) api.updateGlobals({ viewport: JSON.parse(previousViewport) });
    }

    api.on(STORY_PREPARED, onOpenEntry);
    api.on(DOCS_PREPARED, onOpenEntry);
}
