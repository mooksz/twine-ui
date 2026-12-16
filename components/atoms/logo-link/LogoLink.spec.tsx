import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { WEB_APP } from '@/consts/web-app';
import { LogoLink } from './LogoLink';
import css from './LogoLink.module.scss';

describe('LogoLink', () => {
    beforeEach(() => {
        vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://example.com');
    });

    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it('links the logo to the homepage', () => {
        render(<LogoLink />);

        const link = screen.getByRole('link', { name: WEB_APP.name });

        expect(link).toHaveAttribute('href', '/');
        expect(link).toHaveClass(css['logo-link']);
    });

    it('takes a className', () => {
        render(<LogoLink className="custom" />);

        const link = screen.getByRole('link', { name: WEB_APP.name });

        expect(link).toHaveClass('custom');
    });
});
