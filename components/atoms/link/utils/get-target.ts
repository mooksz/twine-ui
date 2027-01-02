import type { HTMLAttributeAnchorTarget } from 'react';

export function getTarget(target?: HTMLAttributeAnchorTarget, isExternalLink?: boolean) {
    /** Controlled / specified target takes precedence */
    if (target) return target;

    /** If its an external link and target was NOT specified we default to _blank */
    if (isExternalLink) return '_blank';

    return undefined;
}
