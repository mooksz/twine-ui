import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CalendarDropdown } from './CalendarDropdown';

const LABEL = 'Year';

describe('CalendarDropdown', () => {
    it('renders a native select with its props and options', () => {
        render(
            <CalendarDropdown aria-label={LABEL} className="own-class" defaultValue="2030">
                <option value="2029">2029</option>
                <option value="2030">2030</option>
            </CalendarDropdown>,
        );

        const dropdown = screen.getByRole('combobox', { name: LABEL });

        expect(dropdown).toBeInstanceOf(HTMLSelectElement);
        expect(dropdown).toHaveClass('own-class');
        expect(dropdown).toHaveValue('2030');
    });

    it('ends the press for its parents, before the mouse is released', async () => {
        const user = userEvent.setup();
        const onPointerUp = vi.fn();
        render(
            <div onPointerUp={onPointerUp}>
                <CalendarDropdown aria-label={LABEL} />
            </div>,
        );

        const dropdown = screen.getByRole('combobox', { name: LABEL });

        await user.pointer({ keys: '[MouseLeft>]', target: dropdown });

        expect(onPointerUp).toHaveBeenCalledTimes(1);
    });

    it('calls its own onMouseDown', async () => {
        const user = userEvent.setup();
        const onMouseDown = vi.fn();
        render(<CalendarDropdown aria-label={LABEL} onMouseDown={onMouseDown} />);

        const dropdown = screen.getByRole('combobox', { name: LABEL });

        await user.click(dropdown);

        expect(onMouseDown).toHaveBeenCalledTimes(1);
    });
});
