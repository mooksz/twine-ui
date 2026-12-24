// Generated from Spinner.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render } from '@testing-library/react';
import { runAxe } from '@/utils/run-axe';
import { Spinner } from './Spinner';
import css from './Spinner.module.scss';

describe('Spinner', () => {
    it('is hidden from screen readers', () => {
        const { container } = render(<Spinner />);

        const spinner = container.querySelector('svg');

        expect(spinner).toHaveAttribute('aria-hidden', 'true');
    });

    it('is as big as the text by default', () => {
        const { container } = render(<Spinner />);

        const spinner = container.querySelector('svg');

        expect(spinner).toHaveClass(css.spinner, css['font-size']);
    });

    it('takes a size and adds its className to the icon', () => {
        const { container } = render(<Spinner size="lg" className="custom-spinner" />);

        const spinner = container.querySelector('svg');

        expect(spinner).toHaveClass(css.spinner, css.lg, 'custom-spinner');
        expect(spinner).not.toHaveClass(css['font-size']);
    });

    it('passes its id and data attributes on to the icon', () => {
        const { container } = render(<Spinner id="own-id" data-track="order" />);

        const spinner = container.querySelector('svg');

        expect(spinner).toHaveAttribute('id', 'own-id');
        expect(spinner).toHaveAttribute('data-track', 'order');
    });

    it('has no accessibility violations', async () => {
        render(<Spinner />);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
