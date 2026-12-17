import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { dictionary } from '@/dictionary/dictionary';
import { SkipLink } from './SkipLink';

describe('SkipLink', () => {
    it('links to the main content', () => {
        render(<SkipLink />);

        const skipLink = screen.getByRole('link', { name: dictionary('skipLink.label') });

        expect(skipLink).toHaveAttribute('href', '#main');
    });
});
