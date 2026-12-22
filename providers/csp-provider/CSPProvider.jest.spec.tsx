// Generated from CSPProvider.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { Select } from '@/components/atoms/select/Select';
import { Style } from '@/components/atoms/style/Style';
import { CSPProvider } from './CSPProvider';

const NONCE = 'abc123';

describe('CSPProvider', () => {
    it('passes the nonce to the style tag of Style', () => {
        const { container } = render(
            <CSPProvider nonce={NONCE}>
                <Style styles={[{ selector: '.box', style: { width: '50%' } }]} />
            </CSPProvider>,
        );

        const styleTag = container.querySelector('style');

        expect(styleTag).toHaveAttribute('nonce', NONCE);
    });

    it('passes the nonce to the style tag of a Base UI component', async () => {
        render(
            <CSPProvider nonce={NONCE}>
                <Select open aria-label="Fruit" options={[{ label: 'Apple', value: 'apple' }]} />
            </CSPProvider>,
        );

        await screen.findByRole('listbox');

        const styleTag = document.querySelector('style');

        expect(styleTag).toHaveAttribute('nonce', NONCE);
    });
});
