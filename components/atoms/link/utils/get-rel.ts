export function getRel(rel?: string, isExternalLink?: boolean) {
    /** Controlled / specified rel takes precedence */
    if (rel) return rel;

    /** If its an external link and rel was NOT specified we default to: external noopener noreferrer */
    if (isExternalLink) return 'external noopener noreferrer';

    return undefined;
}
