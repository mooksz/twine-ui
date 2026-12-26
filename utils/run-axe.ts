import axe from 'axe-core';

/**
 * Checks the whole page with axe, open overlays included. Two rules are off: jsdom doesn't draw, so it has no
 * contrast to check, and a component on its own has no landmarks around it.
 */
export function runAxe() {
    return axe.run(document.body, {
        rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
    });
}
