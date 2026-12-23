// Generated from RowActionLink.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { RowActionLink } from './RowActionLink';
import css from './RowActionLink.module.scss';

describe('RowActionLink', () => {
    beforeEach(() => {
        jest.replaceProperty(process, 'env', { ...process.env, NEXT_PUBLIC_SITE_URL: 'https://example.com' });
    });

    afterEach(() => {
        jest.restoreAllMocks();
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
