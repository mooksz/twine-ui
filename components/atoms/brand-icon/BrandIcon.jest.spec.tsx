// Generated from BrandIcon.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render } from '@testing-library/react';
import { runAxe } from '@/utils/run-axe';
import { BrandIcon } from './BrandIcon';
import css from './BrandIcon.module.scss';

describe('BrandIcon', () => {
    it('draws the brand’s mark, hidden from screen readers', () => {
        const { container } = render(<BrandIcon brand="instagram" />);

        const icon = container.querySelector('svg');

        expect(icon).toHaveAttribute('aria-hidden', 'true');
        expect(icon).toHaveClass(css['brand-icon']);
    });

    it('takes a className', () => {
        const { container } = render(<BrandIcon brand="whatsApp" className="custom" />);

        const icon = container.querySelector('svg');

        expect(icon).toHaveClass('custom');
    });

    it('has no accessibility violations', async () => {
        render(<BrandIcon brand="instagram" />);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
