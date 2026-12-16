import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { WEB_APP } from '@/consts/web-app';
import { Logo } from './Logo';
import css from './Logo.module.scss';

describe('Logo', () => {
    it('shows the site name', () => {
        render(<Logo />);

        const logo = screen.getByText(WEB_APP.name);

        expect(logo).toHaveClass(css.logo);
    });

    it('is not a link', () => {
        render(<Logo />);

        const link = screen.queryByRole('link');

        expect(link).not.toBeInTheDocument();
    });

    it('takes a className', () => {
        render(<Logo className="custom" />);

        const logo = screen.getByText(WEB_APP.name);

        expect(logo).toHaveClass('custom');
    });
});
