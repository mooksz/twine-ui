import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { runAxe } from '@/utils/run-axe';
import { StepChip } from './StepChip';
import css from './StepChip.module.scss';

describe('StepChip', () => {
    it('renders its step number as text', () => {
        render(<StepChip step={3} />);

        const stepChip = screen.getByText('3');

        expect(stepChip).toHaveClass(css['step-chip']);
    });

    it('passes its props on to the element', () => {
        render(<StepChip step={3} id="current-step" className="extra" aria-hidden />);

        const stepChip = screen.getByText('3');

        expect(stepChip).toHaveAttribute('id', 'current-step');
        expect(stepChip).toHaveAttribute('aria-hidden', 'true');
        expect(stepChip).toHaveClass(css['step-chip'], 'extra');
    });

    it('has no accessibility violations', async () => {
        render(<StepChip step={3} />);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
