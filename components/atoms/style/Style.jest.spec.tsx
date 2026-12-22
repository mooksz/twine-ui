// Generated from Style.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { Style } from './Style';

describe('Style', () => {
    it('styles the element with the class name', () => {
        render(
            <>
                <Style styles={[{ selector: 'box', style: { width: '50%', marginTop: 4 } }]} />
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
                        { selector: 'first', style: { width: '50%' } },
                        { selector: 'second', style: { width: '25%' } },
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

    it('writes every rule on the server', () => {
        const html = renderToString(
            <Style
                styles={[
                    { selector: 'first', style: { width: '50%' } },
                    { selector: 'second', style: { width: '25%' } },
                ]}
            />,
        );

        expect(html).toBe('<style>.first { width: 50%; } .second { width: 25%; }</style>');
    });

    it('renders nothing without any values', () => {
        const { container } = render(<Style styles={[{ selector: 'box', style: { width: undefined } }]} />);

        expect(container).toBeEmptyDOMElement();
    });
});
