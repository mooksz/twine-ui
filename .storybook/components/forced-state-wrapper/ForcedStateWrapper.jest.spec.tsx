// Generated from ForcedStateWrapper.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from '@jest/globals';
import { ForcedStateWrapper } from './ForcedStateWrapper';

describe('ForcedStateWrapper', () => {
    it('marks its state on a wrapper around the component', () => {
        render(
            <ForcedStateWrapper state="focus">
                <button type="button">Save</button>
            </ForcedStateWrapper>,
        );

        const button = screen.getByRole('button', { name: 'Save' });
        const wrapper = button.parentElement;

        expect(wrapper).toHaveAttribute('data-state', 'focus');
        expect(button).not.toHaveAttribute('data-state');
    });
});
