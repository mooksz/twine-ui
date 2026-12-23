import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { RowActionLink } from './RowActionLink';
import css from './RowActionLink.module.scss';

describe('RowActionLink', () => {
    beforeEach(() => {
        vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://example.com');
    });

    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it('is named by its label plus the elements that name the row', () => {
        render(
            <>
                <span id="jane-name">Jane Doe</span>
                <RowActionLink label="Open" rowNameIds="jane-name" attributes={{ href: '/' }} />
            </>,
        );

        const link = screen.getByRole('link', { name: 'Open Jane Doe' });

        expect(link).toHaveAttribute('href', '/');
        expect(link).toHaveAttribute('data-row-action');
    });

    it('keeps its name and its own class next to the id and className in attributes', () => {
        render(
            <>
                <span id="jane-name">Jane Doe</span>
                <RowActionLink
                    label="Open"
                    rowNameIds="jane-name"
                    attributes={{ href: '/', id: 'jane-link', className: 'extra', target: '_blank' }}
                />
            </>,
        );

        const link = screen.getByRole('link', { name: 'Open Opens in a new tab. Jane Doe' });

        expect(link).toHaveAttribute('id', 'jane-link');
        expect(link).toHaveAttribute('target', '_blank');
        expect(link).toHaveClass(css.action, 'extra');
    });
});
