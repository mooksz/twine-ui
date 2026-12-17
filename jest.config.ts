import type { Config } from 'jest';
import nextJest from 'next/jest.js';

/**
 * next/jest compiles with Next's SWC, maps CSS Modules to their class names
 * and other imports Jest can't read (stylesheets, images) to stubs, reads
 * tsconfig.json's "paths" and loads the .env files, as `next dev` does.
 */
const createJestConfig = nextJest({ dir: './' });

/**
 * Runs every spec in jsdom with jest-dom's matchers, and fails below 100%
 * coverage.
 */
const config: Config = {
    testEnvironment: '<rootDir>/jest.environment.ts',
    setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
    testMatch: ['<rootDir>/**/*.spec.{ts,tsx}'],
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
        '!*.config.{ts,mjs,js}',
        '!jest.setup.ts',
        '!jest.environment.ts',
        '!.storybook/main.ts',
        '!.storybook/preview.tsx',
        '!.storybook/consts/**',
        '!scripts/**',
    ],
    coverageThreshold: { global: { statements: 100, branches: 100, functions: 100, lines: 100 } },
};

export default createJestConfig(config);
