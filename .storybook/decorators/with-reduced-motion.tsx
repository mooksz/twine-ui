import type { Decorator } from '@storybook/nextjs';
import { ReducedMotion } from '../components/reduced-motion/ReducedMotion';

/**
 * Shows a story as a visitor who prefers reduced motion gets it. It changes the whole page, so on a
 * docs page the story needs its own frame: `docs: { story: { inline: false } }`.
 */
export const withReducedMotion: Decorator = Story => (
    <ReducedMotion>
        <Story />
    </ReducedMotion>
);
