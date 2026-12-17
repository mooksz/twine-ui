import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    resolve: {
        /**
         * Reads tsconfig.json's "paths" natively, so aliases here can never
         * drift out of sync with the ones the app and editor use.
         */
        tsconfigPaths: true,
    },
    test: {
        environment: 'jsdom',
        setupFiles: ['./vitest.setup.ts'],
        // A run that finds no specs, e.g. in a new project, passes instead of failing.
        passWithNoTests: true,
        coverage: {
            include: ['**/*.{ts,tsx,js,mjs}'],
            thresholds: { 100: true },
            exclude: [
                '**/node_modules/**',
                '.next/**',
                'coverage/**',
                'storybook-static/**',
                '**/*.d.ts',
                '**/*.test.{ts,tsx}',
                '**/*.stories.tsx',
                '*.config.{ts,mjs,js}',
                'vitest.setup.ts',
                '.storybook/main.ts',
                '.storybook/preview.tsx',
                '.storybook/consts/**',
                'scripts/**',
            ],
        },
    },
});
