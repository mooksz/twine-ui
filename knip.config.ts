import type { KnipConfig } from 'knip';

/**
 * Knip's plugins (Next.js, Vitest, Storybook, ESLint, Stylelint, Prettier,
 * husky, lint-staged…) find the entry points from their configs.
 */
const config: KnipConfig = {
    // Only named in jest.setup.ts's `declare module '@jest/expect'`, which adds the Vitest matchers to Jest's types.
    ignoreDependencies: ['@jest/expect'],
};

export default config;
