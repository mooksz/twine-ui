// Generated from TokenTable.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from '@jest/globals';
import { TokenTable } from './TokenTable';

describe('TokenTable', () => {
    afterEach(() => {
        document.documentElement.style.removeProperty('--test-spacing');
    });

    it('shows each token with the value the page resolves it to', () => {
        document.documentElement.style.setProperty('--test-spacing', '1.5rem');
        render(<TokenTable tokens={['--test-spacing']} />);

        const name = screen.getByRole('cell', { name: '--test-spacing' });
        const value = screen.getByRole('cell', { name: '1.5rem' });

        expect(name).toBeInTheDocument();
        expect(value).toBeInTheDocument();
    });
});
