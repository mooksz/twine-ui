// Generated from use-stop-own-press.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, renderHook, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from '@jest/globals';
import { useStopOwnPress } from './use-stop-own-press';

function Wrapper() {
    const ref = useStopOwnPress<HTMLDivElement>();

    return (
        <div ref={ref}>
            Wrapper text
            <button type="button">Child</button>
        </div>
    );
}

describe('useStopOwnPress', () => {
    it.each(['mousedown', 'click'])("doesn't pass a %s on the element itself to a parent", async eventName => {
        const user = userEvent.setup();
        const onPressCard = jest.fn();
        render(
            <section aria-label="Card">
                <Wrapper />
            </section>,
        );

        const card = screen.getByRole('region', { name: 'Card' });
        card.addEventListener(eventName, onPressCard);
        const wrapper = screen.getByText('Wrapper text');
        await user.click(wrapper);

        expect(onPressCard).not.toHaveBeenCalled();
    });

    it.each(['mousedown', 'click'])('passes a %s on a child to a parent', async eventName => {
        const user = userEvent.setup();
        const onPressCard = jest.fn();
        render(
            <section aria-label="Card">
                <Wrapper />
            </section>,
        );

        const card = screen.getByRole('region', { name: 'Card' });
        card.addEventListener(eventName, onPressCard);
        const childButton = screen.getByRole('button');
        await user.click(childButton);

        expect(onPressCard).toHaveBeenCalledOnce();
    });

    it('passes a pointerdown on the element itself to a parent, like a native disabled button', async () => {
        const user = userEvent.setup();
        const onPointerDownCard = jest.fn();
        render(
            <section aria-label="Card">
                <Wrapper />
            </section>,
        );

        const card = screen.getByRole('region', { name: 'Card' });
        card.addEventListener('pointerdown', onPointerDownCard);
        const wrapper = screen.getByText('Wrapper text');
        await user.click(wrapper);

        expect(onPointerDownCard).toHaveBeenCalledOnce();
    });

    it('does nothing while its ref is on no element', () => {
        const renderWithoutElement = () => renderHook(() => useStopOwnPress<HTMLDivElement>());

        expect(renderWithoutElement).not.toThrow();
    });
});
