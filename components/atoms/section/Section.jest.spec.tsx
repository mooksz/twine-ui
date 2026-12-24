// Generated from Section.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { runAxe } from '@/utils/run-axe';
import { Section } from './Section';
import css from './Section.module.scss';

const CONTENT = 'Some content in a section.';

describe('Section', () => {
    it('renders a section element', () => {
        render(<Section>{CONTENT}</Section>);

        const section = screen.getByText(CONTENT);

        expect(section.tagName).toBe('SECTION');
    });

    it('takes the section spacing', () => {
        render(<Section>{CONTENT}</Section>);

        const section = screen.getByText(CONTENT);

        expect(section).toHaveClass(css.section);
    });

    it('loses its top padding with noPaddingTop', () => {
        render(<Section noPaddingTop>{CONTENT}</Section>);

        const section = screen.getByText(CONTENT);

        expect(section).toHaveClass(css['no-padding-top']);
    });

    it('is named as a region by the heading its aria-labelledby points at', () => {
        render(
            <Section aria-labelledby="opening-hours">
                <h2 id="opening-hours">Opening hours</h2>
            </Section>,
        );

        const section = screen.queryByRole('region', { name: 'Opening hours' });

        expect(section).toBeInTheDocument();
    });

    it('passes its props on to the element', () => {
        render(
            <Section id="details" className="extra">
                {CONTENT}
            </Section>,
        );

        const section = screen.getByText(CONTENT);

        expect(section).toHaveAttribute('id', 'details');
        expect(section).toHaveClass(css.section, 'extra');
    });

    it('passes its ref on to the section', () => {
        const ref = createRef<HTMLElement>();

        render(<Section ref={ref}>{CONTENT}</Section>);

        const section = screen.getByText(CONTENT);

        expect(ref.current).toBe(section);
    });

    it('has no accessibility violations', async () => {
        render(<Section>{CONTENT}</Section>);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
