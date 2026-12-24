// Generated from Card.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { Send } from 'lucide-react';
import type { Route } from 'next';
import { createRef } from 'react';
import { runAxe } from '@/utils/run-axe';
import badgeCss from '@/components/atoms/badge/Badge.module.scss';
import headingCss from '@/components/atoms/heading/Heading.module.scss';
import linkCss from '@/components/atoms/link/Link.module.scss';
import { Card } from './Card';
import css from './Card.module.scss';

const TITLE = 'Leather backpack';
const IMAGE_SRC = 'https://example.com/backpack.jpg';
const IMAGE_ALT = 'A brown leather backpack';
const DESCRIPTION = 'Handmade, with room for a laptop.';
const BADGE = '€120';
const CHILDREN = 'Ships within three working days.';
const ACTION_LABEL = 'View the backpack';
const HREF = '/products/backpack' as Route;

describe('Card', () => {
    it('renders its title as a heading at its level', () => {
        render(<Card title={TITLE} headingLevel={3} />);

        const heading = screen.getByRole('heading', { name: TITLE, level: 3 });

        expect(heading).toBeInTheDocument();
    });

    it('drops the title margin without a description', () => {
        render(<Card title={TITLE} headingLevel={3} />);

        const heading = screen.getByRole('heading', { name: TITLE });

        expect(heading).toHaveClass(headingCss['no-margin-bottom']);
    });

    it('keeps the title margin with a description', () => {
        render(<Card title={TITLE} headingLevel={3} description={DESCRIPTION} />);

        const heading = screen.getByRole('heading', { name: TITLE });

        expect(heading).not.toHaveClass(headingCss['no-margin-bottom']);
    });

    it('renders its image with its alt text', () => {
        render(<Card title={TITLE} headingLevel={3} image={{ src: IMAGE_SRC, alt: IMAGE_ALT }} />);

        const image = screen.getByRole('img', { name: IMAGE_ALT });

        expect(image).toBeInTheDocument();
    });

    it('shows its image square by default', () => {
        render(<Card title={TITLE} headingLevel={3} image={{ src: IMAGE_SRC, alt: IMAGE_ALT }} />);

        const image = screen.getByRole('img', { name: IMAGE_ALT });

        expect(image.parentElement).toHaveClass(css['image-frame-square']);
    });

    it('shows its image in landscape with shape landscape', () => {
        render(<Card title={TITLE} headingLevel={3} image={{ src: IMAGE_SRC, alt: IMAGE_ALT, shape: 'landscape' }} />);

        const image = screen.getByRole('img', { name: IMAGE_ALT });

        expect(image.parentElement).toHaveClass(css['image-frame-landscape']);
    });

    it('shows its image in portrait with shape portrait', () => {
        render(<Card title={TITLE} headingLevel={3} image={{ src: IMAGE_SRC, alt: IMAGE_ALT, shape: 'portrait' }} />);

        const image = screen.getByRole('img', { name: IMAGE_ALT });

        expect(image.parentElement).toHaveClass(css['image-frame-portrait']);
    });

    it('sizes its image one to four across by default', () => {
        render(<Card title={TITLE} headingLevel={3} image={{ src: IMAGE_SRC, alt: IMAGE_ALT }} />);

        const image = screen.getByRole('img', { name: IMAGE_ALT });

        expect(image).toHaveAttribute(
            'sizes',
            '(min-width: 1200px) 25vw, (min-width: 992px) 33vw, (min-width: 768px) 50vw, 100vw',
        );
    });

    it('sizes its image with its sizes', () => {
        render(<Card title={TITLE} headingLevel={3} image={{ src: IMAGE_SRC, alt: IMAGE_ALT, sizes: '50vw' }} />);

        const image = screen.getByRole('img', { name: IMAGE_ALT });

        expect(image).toHaveAttribute('sizes', '50vw');
    });

    it('passes its other image props on to the image', () => {
        render(<Card title={TITLE} headingLevel={3} image={{ src: IMAGE_SRC, alt: IMAGE_ALT, loading: 'eager' }} />);

        const image = screen.getByRole('img', { name: IMAGE_ALT });

        expect(image).toHaveAttribute('loading', 'eager');
    });

    it('adds its image className to the image', () => {
        render(<Card title={TITLE} headingLevel={3} image={{ src: IMAGE_SRC, alt: IMAGE_ALT, className: 'extra' }} />);

        const image = screen.getByRole('img', { name: IMAGE_ALT });

        expect(image).toHaveClass(css.image, 'extra');
    });

    it('renders no image without one', () => {
        render(<Card title={TITLE} headingLevel={3} />);

        const image = screen.queryByRole('img');

        expect(image).not.toBeInTheDocument();
    });

    it('renders its description', () => {
        render(<Card title={TITLE} headingLevel={3} description={DESCRIPTION} />);

        const description = screen.getByText(DESCRIPTION);

        expect(description).toBeInTheDocument();
    });

    it('renders its badge', () => {
        render(<Card title={TITLE} headingLevel={3} badge={BADGE} />);

        const badge = screen.getByText(BADGE);

        expect(badge).toHaveClass(badgeCss.badge);
    });

    it('renders its children', () => {
        render(
            <Card title={TITLE} headingLevel={3}>
                <p>{CHILDREN}</p>
            </Card>,
        );

        const children = screen.getByText(CHILDREN);

        expect(children).toBeInTheDocument();
    });

    it('renders an article', () => {
        render(<Card title={TITLE} headingLevel={3} />);

        const card = screen.getByRole('article');

        expect(card).toBeInTheDocument();
    });

    it('renders a list item with an li render element', () => {
        render(
            <ul>
                <Card render={<li />} title={TITLE} headingLevel={3} />
            </ul>,
        );

        const card = screen.getByRole('listitem');

        expect(card.tagName).toBe('LI');
    });

    it('passes its ref on to the article', () => {
        const ref = createRef<HTMLElement>();

        render(<Card ref={ref} title={TITLE} headingLevel={3} />);

        const card = screen.getByRole('article');

        expect(ref.current).toBe(card);
    });

    it('passes its props on to the article', () => {
        render(<Card title={TITLE} headingLevel={3} id="backpack" />);

        const card = screen.getByRole('article');

        expect(card).toHaveAttribute('id', 'backpack');
    });

    it('adds its className to the article', () => {
        render(<Card title={TITLE} headingLevel={3} className="extra" />);

        const card = screen.getByRole('article');

        expect(card).toHaveClass(css.card, 'extra');
    });

    describe('action', () => {
        beforeEach(() => {
            jest.replaceProperty(process, 'env', { ...process.env, NEXT_PUBLIC_SITE_URL: 'https://example.com' });
        });

        afterEach(() => {
            jest.restoreAllMocks();
        });

        it('renders a link named by its action label to its href', () => {
            render(<Card title={TITLE} headingLevel={3} href={HREF} actionLabel={ACTION_LABEL} />);

            const link = screen.getByRole('link', { name: ACTION_LABEL });

            expect(link).toHaveAttribute('href', HREF);
        });

        it('renders the link as a primary button', () => {
            render(<Card title={TITLE} headingLevel={3} href={HREF} actionLabel={ACTION_LABEL} />);

            const link = screen.getByRole('link', { name: ACTION_LABEL });

            expect(link).toHaveClass(linkCss.primary);
        });

        it('renders the link as a secondary button with actionVariant secondary', () => {
            render(
                <Card
                    title={TITLE}
                    headingLevel={3}
                    href={HREF}
                    actionLabel={ACTION_LABEL}
                    actionVariant="secondary"
                />,
            );

            const link = screen.getByRole('link', { name: ACTION_LABEL });

            expect(link).toHaveClass(linkCss.secondary);
        });

        it('renders its action icon in the link', () => {
            render(
                <Card title={TITLE} headingLevel={3} href={HREF} actionLabel={ACTION_LABEL} actionIcon={<Send />} />,
            );

            const link = screen.getByRole('link', { name: ACTION_LABEL });
            const actionIcon = link.firstElementChild?.firstElementChild;

            expect(actionIcon).toHaveClass('lucide-send');
        });

        it('renders no link without one', () => {
            render(<Card title={TITLE} headingLevel={3} />);

            const link = screen.queryByRole('link');

            expect(link).not.toBeInTheDocument();
        });
    });

    it('has no accessibility violations', async () => {
        render(
            <Card
                title={TITLE}
                headingLevel={3}
                description={DESCRIPTION}
                image={{ src: IMAGE_SRC, alt: IMAGE_ALT }}
                badge={BADGE}
            >
                {CHILDREN}
            </Card>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
