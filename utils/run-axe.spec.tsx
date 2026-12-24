import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { runAxe } from './run-axe';

describe('runAxe', () => {
    it('finds no violations in an accessible page', async () => {
        render(<input aria-label="Email address" />);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });

    it('finds a control without a name', async () => {
        render(<input />);

        const { violations } = await runAxe();

        expect(violations.map(violation => violation.id)).toEqual(['label']);
    });
});
