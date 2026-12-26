import type { Config } from 'jest';
import nextJest from 'next/jest.js';

/**
 * next/jest compiles with Next's SWC, maps CSS Modules to their class names
 * and other imports Jest can't read (stylesheets, images) to stubs, reads
 * tsconfig.json's "paths" and loads the .env files, as `next dev` does.
 */
const createJestConfig = nextJest({ dir: './' });

/**
 * Runs the Jest copy of every spec (`*.jest.spec.{ts,tsx}`), generated from
 * its Vitest original by `pnpm jest:sync`. Mirrors `vitest.config.ts`: the
 * same environment, setup and 100% coverage threshold.
 */
const config: Config = {
    testEnvironment: '<rootDir>/jest.environment.ts',
    setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
    testMatch: ['<rootDir>/**/*.jest.spec.{ts,tsx}'],
    testPathIgnorePatterns: ['/node_modules/', '<rootDir>/.next/'],
    // A run that finds no specs, e.g. in a new project, passes instead of failing.
    passWithNoTests: true,
    coverageProvider: 'babel',
    collectCoverageFrom: [
        '**/*.{ts,tsx,js,mjs}',
        '.storybook/**/*.{ts,tsx}',
        '!**/node_modules/**',
        '!.next/**',
        '!coverage/**',
        '!storybook-static/**',
        '!**/*.d.ts',
        '!**/*.spec.{ts,tsx}',
        '!**/*.stories.tsx',
        '!**/story-examples/**',
        '!*.config.{ts,mjs,js}',
        '!vitest.setup.ts',
        '!jest.setup.ts',
        '!jest.environment.ts',
        '!.storybook/main.ts',
        '!.storybook/manager.ts',
        '!.storybook/preview.tsx',
        '!.storybook/consts/**',
        '!scripts/**',
    ],
    coverageThreshold: { global: { statements: 100, branches: 100, functions: 100, lines: 100 } },
};

export default createJestConfig(config);
