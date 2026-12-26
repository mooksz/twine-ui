// Generated from Skeleton.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render } from '@testing-library/react';
import { runAxe } from '@/utils/run-axe';
import { Skeleton } from './Skeleton';
import css from './Skeleton.module.scss';

describe('Skeleton', () => {
    it('is hidden from screen readers', () => {
        const { container } = render(<Skeleton />);

        const skeleton = container.querySelector('span');

        expect(skeleton).toHaveAttribute('aria-hidden', 'true');
    });

    it('is a text line by default', () => {
        const { container } = render(<Skeleton />);

        const skeleton = container.querySelector('span');

        expect(skeleton).toHaveClass(css.skeleton, css.text);
    });

    it.each(['text', 'rectangle', 'circle'] as const)('takes the shape %s', shape => {
        const { container } = render(<Skeleton shape={shape} />);

        const skeleton = container.querySelector('span');

        expect(skeleton).toHaveClass(css.skeleton, css[shape]);
    });

    it('takes a width and a height', () => {
        const { container } = render(<Skeleton shape="rectangle" width="50%" height="200px" />);

        const skeleton = container.querySelector('span');

        expect(skeleton).toHaveStyle({ width: '50%', height: '200px' });
    });

    it('passes its props on to the element', () => {
        const { container } = render(
            <Skeleton id="title-placeholder" className="extra" width="50%" style={{ margin: '4px' }} />,
        );

        const skeleton = container.querySelector('span');

        expect(skeleton).toHaveAttribute('id', 'title-placeholder');
        expect(skeleton).toHaveClass(css.skeleton, 'extra');
        expect(skeleton).toHaveStyle({ width: '50%', margin: '4px' });
    });

    it('takes its width and height from style too', () => {
        const { container } = render(<Skeleton shape="rectangle" style={{ width: '50%', height: '200px' }} />);

        const skeleton = container.querySelector('span');

        expect(skeleton).toHaveStyle({ width: '50%', height: '200px' });
    });

    it('keeps its own size next to another Skeleton', () => {
        const { container } = render(
            <>
                <Skeleton width="50%" />
                <Skeleton width="25%" />
            </>,
        );

        const [first, second] = container.querySelectorAll('span');

        expect(first).toHaveStyle({ width: '50%' });
        expect(second).toHaveStyle({ width: '25%' });
    });

    it('has no accessibility violations', async () => {
        render(<Skeleton />);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
