// Generated from Style.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { runAxe } from '@/utils/run-axe';
import { CSPProvider } from '@/providers/csp-provider/CSPProvider';
import { Style } from './Style';

describe('Style', () => {
    it('styles the element with the class name', () => {
        render(
            <>
                <Style styles={[{ selector: '.box', style: { width: '50%', marginTop: 4 } }]} />
                <p className="box">Box</p>
            </>,
        );

        const box = screen.getByText('Box');

        expect(box).toHaveStyle({ width: '50%', marginTop: '4px' });
    });

    it('takes styles for more than one class name', () => {
        render(
            <>
                <Style
                    styles={[
                        { selector: '.first', style: { width: '50%' } },
                        { selector: '.second', style: { width: '25%' } },
                    ]}
                />
                <p className="first">First</p>
                <p className="second">Second</p>
            </>,
        );

        const first = screen.getByText('First');
        const second = screen.getByText('Second');

        expect(first).toHaveStyle({ width: '50%' });
        expect(second).toHaveStyle({ width: '25%' });
    });

    it('takes any CSS selector', () => {
        render(
            <>
                <Style styles={[{ selector: '.list > .item', style: { width: '50%' } }]} />
                <ul className="list">
                    <li className="item">Item</li>
                </ul>
            </>,
        );

        const item = screen.getByRole('listitem');

        expect(item).toHaveStyle({ width: '50%' });
    });

    it('writes every rule on the server', () => {
        const html = renderToString(
            <Style
                styles={[
                    { selector: '.first', style: { width: '50%' } },
                    { selector: '.second', style: { width: '25%' } },
                ]}
            />,
        );

        expect(html).toBe('<style>.first { width: 50%; } .second { width: 25%; }</style>');
    });

    it('gives its style tag the nonce from the CSPProvider', () => {
        const { container } = render(
            <CSPProvider nonce="abc123">
                <Style styles={[{ selector: '.box', style: { width: '50%' } }]} />
            </CSPProvider>,
        );

        const styleTag = container.querySelector('style');

        expect(styleTag).toHaveAttribute('nonce', 'abc123');
    });

    it('leaves out a rule without a selector', () => {
        const html = renderToString(
            <Style
                styles={[
                    { selector: undefined, style: { width: '50%' } },
                    { selector: '.box', style: { width: '25%' } },
                ]}
            />,
        );

        expect(html).toBe('<style>.box { width: 25%; }</style>');
    });

    it('renders nothing without any values', () => {
        const { container } = render(<Style styles={[{ selector: '.box', style: { width: undefined } }]} />);

        expect(container).toBeEmptyDOMElement();
    });

    it('has no accessibility violations', async () => {
        render(
            <>
                <Style styles={[{ selector: '.box', style: { width: '50%' } }]} />
                <p className="box">Box</p>
            </>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
