// Generated from Steps.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen, within } from '@testing-library/react';
import { runAxe } from '@/utils/run-axe';
import headingCss from '@/components/atoms/heading/Heading.module.scss';
import stepChipCss from '@/components/atoms/step-chip/StepChip.module.scss';
import textCss from '@/components/atoms/text/Text.module.scss';
import { Steps } from './Steps';
import css from './Steps.module.scss';

const STEPS = [
    { title: 'Choose a product', text: 'Pick the one that suits you best.' },
    { title: 'Place your order', text: 'Fill in the form and pay online.' },
    { title: 'Receive it', text: 'We deliver it to your door.' },
];

describe('Steps', () => {
    it('renders an ordered list', () => {
        render(<Steps steps={STEPS} aria-label="How it works" />);

        const list = screen.getByRole('list', { name: 'How it works' });

        expect(list.tagName).toBe('OL');
    });

    it('renders a list item per step', () => {
        render(<Steps steps={STEPS} />);

        const list = screen.getByRole('list');
        const items = within(list).getAllByRole('listitem');

        expect(items).toHaveLength(3);
    });

    it('numbers each step with a StepChip by its position', () => {
        render(<Steps steps={STEPS} />);

        const items = screen.getAllByRole('listitem');
        const thirdStepChip = within(items[2]).getByText('3');

        expect(thirdStepChip).toHaveClass(stepChipCss['step-chip']);
    });

    it('hides the StepChip from screen readers, which hear the number from the list', () => {
        render(<Steps steps={STEPS} />);

        const items = screen.getAllByRole('listitem');
        const firstStepChip = within(items[0]).getByText('1');

        expect(firstStepChip).toHaveAttribute('aria-hidden', 'true');
    });

    it('shows each title as a level-3 heading by default', () => {
        render(<Steps steps={STEPS} />);

        const items = screen.getAllByRole('listitem');
        const secondTitle = within(items[1]).getByRole('heading', { name: 'Place your order' });

        expect(secondTitle.tagName).toBe('H3');
    });

    it('renders the titles at the heading level of headingLevel', () => {
        render(<Steps steps={STEPS} headingLevel={4} />);

        const title = screen.getByRole('heading', { name: 'Choose a product' });

        expect(title.tagName).toBe('H4');
    });

    it('keeps the look of the titles at another heading level', () => {
        render(<Steps steps={STEPS} headingLevel={2} />);

        const title = screen.getByRole('heading', { name: 'Choose a product' });

        expect(title).toHaveClass(headingCss['size-5']);
    });

    it('shows each text as a paragraph', () => {
        render(<Steps steps={STEPS} />);

        const items = screen.getAllByRole('listitem');
        const thirdText = within(items[2]).getByText('We deliver it to your door.');

        expect(thirdText.tagName).toBe('P');
    });

    it('shows each text in the small size', () => {
        render(<Steps steps={STEPS} />);

        const text = screen.getByText('We deliver it to your door.');

        expect(text).toHaveClass(textCss['size-sm']);
    });

    it('keeps the list role that Safari drops from a list without markers', () => {
        render(<Steps steps={STEPS} />);

        const list = screen.getByRole('list');

        expect(list).toHaveAttribute('role', 'list');
    });

    it('takes the steps look', () => {
        render(<Steps steps={STEPS} />);

        const list = screen.getByRole('list');

        expect(list).toHaveClass(css.steps);
    });

    it('passes its props on to the list', () => {
        render(<Steps steps={STEPS} id="how-it-works" className="extra" />);

        const list = screen.getByRole('list');

        expect(list).toHaveAttribute('id', 'how-it-works');
        expect(list).toHaveClass(css.steps, 'extra');
    });

    it('has no accessibility violations', async () => {
        render(<Steps steps={STEPS} />);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
