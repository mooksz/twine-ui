const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

function findReducedMotionRules(rules: CSSRuleList): CSSMediaRule[] {
    return Array.from(rules).flatMap(rule => {
        if (rule instanceof CSSMediaRule && rule.media.mediaText === REDUCED_MOTION) return rule;

        // A rule with rules inside it, like @layer.
        return 'cssRules' in rule ? findReducedMotionRules(rule.cssRules as CSSRuleList) : [];
    });
}

/** Applies the page's styles for reduced motion, whatever the visitor's own setting is. Returns a function that undoes it. */
export function forceReducedMotion() {
    const reducedMotionRules = Array.from(document.styleSheets).flatMap(sheet =>
        findReducedMotionRules(sheet.cssRules),
    );

    for (const rule of reducedMotionRules) rule.media.mediaText = 'all';

    return () => {
        for (const rule of reducedMotionRules) rule.media.mediaText = REDUCED_MOTION;
    };
}
