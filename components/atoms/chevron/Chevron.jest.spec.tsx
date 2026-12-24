// Generated from Chevron.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render } from '@testing-library/react';
import { runAxe } from '@/utils/run-axe';
import { Chevron } from './Chevron';
import css from './Chevron.module.scss';

describe('Chevron', () => {
    it('is hidden from screen readers', () => {
        const { container } = render(<Chevron />);

        const chevron = container.querySelector('svg');

        expect(chevron).toHaveAttribute('aria-hidden', 'true');
    });

    it('points down by default', () => {
        const { container } = render(<Chevron />);

        const chevron = container.querySelector('svg');

        expect(chevron).toHaveAttribute('data-orientation', 'down');
    });

    it('points in its orientation', () => {
        const { container } = render(<Chevron orientation="left" />);

        const chevron = container.querySelector('svg');

        expect(chevron).toHaveAttribute('data-orientation', 'left');
    });

    it('stretches its triangle to its box', () => {
        const { container } = render(<Chevron />);

        const chevron = container.querySelector('svg');

        expect(chevron).toHaveAttribute('preserveAspectRatio', 'none');
    });

    it('adds its className to the icon', () => {
        const { container } = render(<Chevron className="custom-chevron" />);

        const chevron = container.querySelector('svg');

        expect(chevron).toHaveClass(css.chevron, 'custom-chevron');
    });

    it('has no accessibility violations', async () => {
        render(<Chevron />);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
