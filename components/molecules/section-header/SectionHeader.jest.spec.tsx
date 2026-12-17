// Generated from SectionHeader.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { Send } from 'lucide-react';
import type { Route } from 'next';
import { afterEach, beforeEach, describe, expect, it } from '@jest/globals';
import badgeCss from '@/components/atoms/badge/Badge.module.scss';
import eyebrowCss from '@/components/atoms/eyebrow/Eyebrow.module.scss';
import headingCss from '@/components/atoms/heading/Heading.module.scss';
import linkCss from '@/components/atoms/link/Link.module.scss';
import textCss from '@/components/atoms/text/Text.module.scss';
import { SectionHeader } from './SectionHeader';
import css from './SectionHeader.module.scss';

const TITLE = 'Section title';
const INTRO = 'A short introduction to what follows.';
const HREF = '/products' as Route;
const ACTION_LABEL = 'View all';

describe('SectionHeader', () => {
    it.each([1, 2, 3] as const)('renders the title as a heading at level %i', level => {
        render(<SectionHeader title={TITLE} headingLevel={level} />);

        const heading = screen.getByRole('heading', { name: TITLE, level });

        expect(heading).toBeInTheDocument();
    });

    it('gives the heading its headingId, for a section to point aria-labelledby at', () => {
        render(<SectionHeader title={TITLE} headingLevel={2} headingId="section-title" />);

        const heading = screen.getByRole('heading', { name: TITLE });

        expect(heading).toHaveAttribute('id', 'section-title');
    });

    it('shows the eyebrow above the title', () => {
        render(<SectionHeader title={TITLE} headingLevel={2} eyebrow="Category" />);

        const heading = screen.getByRole('heading', { name: TITLE });
        const eyebrow = screen.getByText('Category');

        expect(eyebrow.nextElementSibling).toBe(heading);
    });

    it('drops the title margin without an intro', () => {
        render(<SectionHeader title={TITLE} headingLevel={2} />);

        const heading = screen.getByRole('heading', { name: TITLE });

        expect(heading).toHaveClass(headingCss['no-margin-bottom']);
    });

    it('keeps the title margin with an intro', () => {
        render(<SectionHeader title={TITLE} headingLevel={2} intro={INTRO} />);

        const heading = screen.getByRole('heading', { name: TITLE });

        expect(heading).not.toHaveClass(headingCss['no-margin-bottom']);
    });

    it('groups its title in an hgroup', () => {
        render(<SectionHeader title={TITLE} headingLevel={2} />);

        const heading = screen.getByRole('heading', { name: TITLE });

        expect(heading.parentElement?.tagName).toBe('HGROUP');
    });

    it('groups the eyebrow with the title', () => {
        render(<SectionHeader title={TITLE} headingLevel={2} eyebrow="Category" />);

        const heading = screen.getByRole('heading', { name: TITLE });
        const eyebrow = screen.getByText('Category');

        expect(eyebrow.parentElement).toBe(heading.parentElement);
    });

    it('shows the eyebrow as an Eyebrow', () => {
        render(<SectionHeader title={TITLE} headingLevel={2} eyebrow="Category" />);

        const eyebrow = screen.getByText('Category');

        expect(eyebrow).toHaveClass(eyebrowCss.eyebrow);
    });

    it('shows the badge above the title', () => {
        render(<SectionHeader title={TITLE} headingLevel={2} badge="Step 1 of 3" />);

        const heading = screen.getByRole('heading', { name: TITLE });
        const badge = screen.getByText('Step 1 of 3');

        expect(badge.nextElementSibling).toBe(heading.parentElement);
    });

    it('shows the badge as a Badge', () => {
        render(<SectionHeader title={TITLE} headingLevel={2} badge="Step 1 of 3" />);

        const badge = screen.getByText('Step 1 of 3');

        expect(badge).toHaveClass(badgeCss.badge);
    });

    it('shows the intro below the title', () => {
        render(<SectionHeader title={TITLE} headingLevel={2} intro={INTRO} />);

        const heading = screen.getByRole('heading', { name: TITLE });
        const intro = screen.getByText(INTRO);

        expect(heading.parentElement?.nextElementSibling).toBe(intro);
    });

    it('shows the intro at a readable width', () => {
        render(<SectionHeader title={TITLE} headingLevel={2} intro={INTRO} />);

        const intro = screen.getByText(INTRO);

        expect(intro).toHaveClass(css.intro);
    });

    it('shows the intro muted', () => {
        render(<SectionHeader title={TITLE} headingLevel={2} intro={INTRO} />);

        const intro = screen.getByText(INTRO);

        expect(intro).toHaveClass(textCss.muted);
    });

    it('shows the intro at body size below a section heading', () => {
        render(<SectionHeader title={TITLE} headingLevel={2} intro={INTRO} />);

        const intro = screen.getByText(INTRO);

        expect(intro).toHaveClass(textCss['size-md']);
    });

    it('shows the intro large below a page heading', () => {
        render(<SectionHeader title={TITLE} headingLevel={1} intro={INTRO} />);

        const intro = screen.getByText(INTRO);

        expect(intro).toHaveClass(textCss['size-lg']);
    });

    it('passes its other props on to its root', () => {
        render(<SectionHeader title={TITLE} headingLevel={2} className="extra" data-testid="section-header" />);

        const sectionHeader = screen.getByTestId('section-header');

        expect(sectionHeader).toHaveClass(css['section-header'], 'extra');
    });

    describe('action', () => {
        beforeEach(() => {
            jest.replaceProperty(process, 'env', { ...process.env, NEXT_PUBLIC_SITE_URL: 'https://example.com' });
        });

        afterEach(() => {
            jest.restoreAllMocks();
        });

        it('links to href, named by actionLabel', () => {
            render(<SectionHeader title={TITLE} headingLevel={2} href={HREF} actionLabel={ACTION_LABEL} />);

            const link = screen.getByRole('link', { name: ACTION_LABEL });

            expect(link).toHaveAttribute('href', HREF);
        });

        it('shows an arrow after the link text', () => {
            render(<SectionHeader title={TITLE} headingLevel={2} href={HREF} actionLabel={ACTION_LABEL} />);

            const link = screen.getByRole('link', { name: ACTION_LABEL });
            // A hidden icon has no role or label to query it by.
            const icon = link.lastElementChild?.querySelector('svg');

            expect(icon).not.toBeNull();
        });

        it('shows the link as a link by default', () => {
            render(<SectionHeader title={TITLE} headingLevel={2} href={HREF} actionLabel={ACTION_LABEL} />);

            const link = screen.getByRole('link', { name: ACTION_LABEL });

            expect(link).toHaveClass(linkCss.link);
        });

        it.each(['primary', 'secondary', 'tertiary'] as const)('shows the link as %s with actionVariant', variant => {
            render(
                <SectionHeader
                    title={TITLE}
                    headingLevel={2}
                    href={HREF}
                    actionLabel={ACTION_LABEL}
                    actionVariant={variant}
                />,
            );

            const link = screen.getByRole('link', { name: ACTION_LABEL });

            expect(link).toHaveClass(linkCss[variant]);
        });

        it('shows its action icon after the link text instead of the arrow', () => {
            render(
                <SectionHeader
                    title={TITLE}
                    headingLevel={2}
                    href={HREF}
                    actionLabel={ACTION_LABEL}
                    actionIcon={<Send />}
                />,
            );

            const link = screen.getByRole('link', { name: ACTION_LABEL });
            const actionIcon = link.lastElementChild?.firstElementChild;

            expect(actionIcon).toHaveClass('lucide-send');
        });

        it('shows its action icon before the link text with actionIconPosition start', () => {
            render(
                <SectionHeader
                    title={TITLE}
                    headingLevel={2}
                    href={HREF}
                    actionLabel={ACTION_LABEL}
                    actionIcon={<Send />}
                    actionIconPosition="start"
                />,
            );

            const link = screen.getByRole('link', { name: ACTION_LABEL });
            const firstNode = link.firstChild;

            expect(firstNode).toHaveClass(linkCss.icon);
        });

        it('comes after the intro, to sit below it on a phone', () => {
            render(
                <SectionHeader title={TITLE} headingLevel={2} intro={INTRO} href={HREF} actionLabel={ACTION_LABEL} />,
            );

            const intro = screen.getByText(INTRO);
            const link = screen.getByRole('link', { name: ACTION_LABEL });

            expect(intro.compareDocumentPosition(link)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
        });

        it('keeps the link on one line', () => {
            render(<SectionHeader title={TITLE} headingLevel={2} href={HREF} actionLabel={ACTION_LABEL} />);

            const link = screen.getByRole('link', { name: ACTION_LABEL });

            expect(link).toHaveClass(css.action);
        });

        it('is left out without href and actionLabel', () => {
            render(<SectionHeader title={TITLE} headingLevel={2} />);

            const link = screen.queryByRole('link');

            expect(link).not.toBeInTheDocument();
        });

        it('only types an href and an action label together', () => {
            // @ts-expect-error: a link needs a label
            const withoutLabel = <SectionHeader title={TITLE} headingLevel={2} href={HREF} />;
            // @ts-expect-error: a label needs a link
            const withoutHref = <SectionHeader title={TITLE} headingLevel={2} actionLabel={ACTION_LABEL} />;

            expect(withoutLabel).toBeDefined();
            expect(withoutHref).toBeDefined();
        });
    });
});
