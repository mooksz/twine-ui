// Generated from FeatureCard.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { Mail, Send, Truck } from 'lucide-react';
import { runAxe } from '@/utils/run-axe';
import headingCss from '@/components/atoms/heading/Heading.module.scss';
import iconChipCss from '@/components/atoms/icon-chip/IconChip.module.scss';
import linkCss from '@/components/atoms/link/Link.module.scss';
import stepChipCss from '@/components/atoms/step-chip/StepChip.module.scss';
import { FeatureCard } from './FeatureCard';
import css from './FeatureCard.module.scss';

const TITLE = 'Free delivery';
const HIGHLIGHT = 'Within three working days';
const TEXT = 'We deliver every order to your door, at no extra cost.';
const HREF = 'mailto:hello@example.com';
const ACTION_LABEL = 'Email us';

describe('FeatureCard', () => {
    beforeEach(() => {
        jest.replaceProperty(process, 'env', { ...process.env, NEXT_PUBLIC_SITE_URL: 'https://example.com' });
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('renders its title as an h3 by default', () => {
        render(<FeatureCard icon={Truck} title={TITLE} />);

        const heading = screen.getByRole('heading', { level: 3, name: TITLE });

        expect(heading).toBeInTheDocument();
    });

    it('renders its title as a heading at its level', () => {
        render(<FeatureCard icon={Truck} title={TITLE} headingLevel={4} />);

        const heading = screen.getByRole('heading', { level: 4, name: TITLE });

        expect(heading).toBeInTheDocument();
    });

    it('shows its title at the h5 size at any level', () => {
        render(<FeatureCard icon={Truck} title={TITLE} headingLevel={2} />);

        const heading = screen.getByRole('heading', { level: 2, name: TITLE });

        expect(heading).toHaveClass(headingCss['size-5']);
    });

    it('renders an icon chip above the title with an icon', () => {
        render(<FeatureCard icon={Truck} title={TITLE} headingLevel={3} />);

        const heading = screen.getByRole('heading', { name: TITLE });
        const chip = heading.previousElementSibling;

        expect(chip).toHaveClass(iconChipCss['icon-chip']);
    });

    it('renders its icon in the icon chip', () => {
        render(<FeatureCard icon={Truck} title={TITLE} headingLevel={3} />);

        const heading = screen.getByRole('heading', { name: TITLE });
        const icon = heading.previousElementSibling?.firstElementChild;

        expect(icon).toHaveClass('lucide-truck');
    });

    it('renders a step chip above the title with a step', () => {
        render(<FeatureCard step={2} title={TITLE} headingLevel={3} />);

        const heading = screen.getByRole('heading', { name: TITLE });
        const chip = heading.previousElementSibling;

        expect(chip).toHaveClass(stepChipCss['step-chip']);
    });

    it('renders its step number in the step chip', () => {
        render(<FeatureCard step={2} title={TITLE} headingLevel={3} />);

        const heading = screen.getByRole('heading', { name: TITLE });
        const chip = heading.previousElementSibling;

        expect(chip).toHaveTextContent('2');
    });

    it('renders its highlight under the title', () => {
        render(<FeatureCard icon={Truck} title={TITLE} headingLevel={3} highlight={HIGHLIGHT} />);

        const heading = screen.getByRole('heading', { name: TITLE });
        const highlight = screen.getByText(HIGHLIGHT);

        expect(heading.nextElementSibling).toBe(highlight);
    });

    it('renders its text', () => {
        render(<FeatureCard icon={Truck} title={TITLE} headingLevel={3} text={TEXT} />);

        const text = screen.getByText(TEXT);

        expect(text).toBeInTheDocument();
    });

    it('renders its action as a link to its href', () => {
        render(<FeatureCard icon={Mail} title={TITLE} headingLevel={3} href={HREF} actionLabel={ACTION_LABEL} />);

        const link = screen.getByRole('link', { name: ACTION_LABEL });

        expect(link).toHaveAttribute('href', HREF);
    });

    it('renders its action as a primary link by default', () => {
        render(<FeatureCard icon={Mail} title={TITLE} headingLevel={3} href={HREF} actionLabel={ACTION_LABEL} />);

        const link = screen.getByRole('link', { name: ACTION_LABEL });

        expect(link).toHaveClass(linkCss.primary);
    });

    it('renders its action as a secondary link with actionVariant secondary', () => {
        render(
            <FeatureCard
                icon={Mail}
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
            <FeatureCard
                icon={Mail}
                title={TITLE}
                headingLevel={3}
                href={HREF}
                actionLabel={ACTION_LABEL}
                actionIcon={<Send />}
            />,
        );

        const link = screen.getByRole('link', { name: ACTION_LABEL });
        const actionIcon = link.firstElementChild?.firstElementChild;

        expect(actionIcon).toHaveClass('lucide-send');
    });

    it('passes its props on to the card', () => {
        render(<FeatureCard icon={Truck} title={TITLE} headingLevel={3} id="delivery" />);

        const heading = screen.getByRole('heading', { name: TITLE });
        const card = heading.parentElement;

        expect(card).toHaveAttribute('id', 'delivery');
    });

    it('adds its className to the card', () => {
        render(<FeatureCard icon={Truck} title={TITLE} headingLevel={3} className="extra" />);

        const heading = screen.getByRole('heading', { name: TITLE });
        const card = heading.parentElement;

        expect(card).toHaveClass(css['feature-card'], 'extra');
    });

    it('renders the render element', () => {
        render(
            <ul>
                <FeatureCard render={<li />} icon={Truck} title={TITLE} headingLevel={3} />
            </ul>,
        );

        const card = screen.getByRole('listitem');

        expect(card).toHaveClass(css['feature-card']);
    });

    it('only types an href and an action label together', () => {
        // @ts-expect-error: a link needs a label
        const withoutLabel = <FeatureCard icon={Mail} title={TITLE} headingLevel={3} href={HREF} />;
        // @ts-expect-error: a label needs a link
        const withoutHref = <FeatureCard icon={Mail} title={TITLE} headingLevel={3} actionLabel={ACTION_LABEL} />;

        expect(withoutLabel).toBeDefined();
        expect(withoutHref).toBeDefined();
    });

    it('only types an icon or a step, never both', () => {
        // @ts-expect-error: a card shows an icon or a step number, not both
        const withBoth = <FeatureCard icon={Truck} step={2} title={TITLE} headingLevel={3} />;
        // @ts-expect-error: a card needs an icon or a step number
        const withNeither = <FeatureCard title={TITLE} headingLevel={3} />;

        expect(withBoth).toBeDefined();
        expect(withNeither).toBeDefined();
    });

    it('has no accessibility violations', async () => {
        render(<FeatureCard icon={Truck} title={TITLE} text={TEXT} />);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
