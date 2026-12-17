// Generated from SearchInput.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from '@jest/globals';
import { SearchInput } from './SearchInput';
import inputCss from '../input/Input.module.scss';

const LABEL = 'Search';

describe('SearchInput', () => {
    it('renders a search box', () => {
        render(<SearchInput aria-label={LABEL} />);

        const input = screen.getByRole('searchbox', { name: LABEL });

        expect(input).toHaveAttribute('type', 'search');
    });

    it('shows its icon at the start', () => {
        render(<SearchInput aria-label={LABEL} />);

        const input = screen.getByRole('searchbox', { name: LABEL });

        expect(input).toHaveClass(inputCss['with-icon'], inputCss['with-icon-start']);
    });

    it('passes props on to the input', () => {
        render(<SearchInput aria-label={LABEL} name="query" placeholder="Search products" disabled />);

        const input = screen.getByRole('searchbox', { name: LABEL });

        expect(input).toHaveAttribute('name', 'query');
        expect(input).toHaveAttribute('placeholder', 'Search products');
        expect(input).toBeDisabled();
    });
});
