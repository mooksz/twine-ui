// Generated from Pill.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { ToggleGroup } from '@base-ui/react/toggle-group';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { runAxe } from '@/utils/run-axe';
import { Pill } from './Pill';
import css from './Pill.module.scss';

const LABEL = 'Outdoor';

describe('Pill', () => {
    it('is a button whose aria-pressed follows pressed', () => {
        const { rerender } = render(<Pill pressed={false}>{LABEL}</Pill>);

        const pill = screen.getByRole('button', { name: LABEL });

        expect(pill).toHaveAttribute('aria-pressed', 'false');

        rerender(<Pill pressed>{LABEL}</Pill>);

        expect(pill).toHaveAttribute('aria-pressed', 'true');
    });

    it('toggles when clicked', async () => {
        const user = userEvent.setup();
        render(<Pill>{LABEL}</Pill>);

        const pill = screen.getByRole('button', { name: LABEL });

        await user.click(pill);

        expect(pill).toHaveAttribute('aria-pressed', 'true');

        await user.click(pill);

        expect(pill).toHaveAttribute('aria-pressed', 'false');
    });

    it('toggles with Enter', async () => {
        const user = userEvent.setup();
        render(<Pill>{LABEL}</Pill>);

        const pill = screen.getByRole('button', { name: LABEL });

        await user.tab();
        await user.keyboard('{Enter}');

        expect(pill).toHaveFocus();
        expect(pill).toHaveAttribute('aria-pressed', 'true');
    });

    it('toggles with Space', async () => {
        const user = userEvent.setup();
        render(<Pill>{LABEL}</Pill>);

        const pill = screen.getByRole('button', { name: LABEL });

        await user.tab();
        await user.keyboard(' ');

        expect(pill).toHaveFocus();
        expect(pill).toHaveAttribute('aria-pressed', 'true');
    });

    it('reports the new state to onPressedChange', async () => {
        const user = userEvent.setup();
        const onPressedChange = jest.fn();
        render(
            <Pill defaultPressed onPressedChange={onPressedChange}>
                {LABEL}
            </Pill>,
        );

        const pill = screen.getByRole('button', { name: LABEL });

        await user.click(pill);

        expect(onPressedChange).toHaveBeenCalledTimes(1);
        expect(onPressedChange).toHaveBeenCalledWith(false, expect.anything());
    });

    it("can't be toggled while disabled", async () => {
        const user = userEvent.setup();
        const onPressedChange = jest.fn();
        render(
            <Pill disabled onPressedChange={onPressedChange}>
                {LABEL}
            </Pill>,
        );

        const pill = screen.getByRole('button', { name: LABEL });

        await user.click(pill);
        await user.tab();

        expect(pill).toBeDisabled();
        expect(pill).not.toHaveFocus();
        expect(pill).toHaveAttribute('aria-pressed', 'false');
        expect(onPressedChange).not.toHaveBeenCalled();
    });

    it('hides its checkmark from screen readers', () => {
        render(<Pill defaultPressed>{LABEL}</Pill>);

        const pill = screen.getByRole('button', { name: LABEL });
        const checkIcon = pill.querySelector('svg');

        expect(checkIcon).toHaveClass(css['check-icon']);
        expect(checkIcon).toHaveAttribute('aria-hidden', 'true');
    });

    it("adds its value to a ToggleGroup's value", async () => {
        const user = userEvent.setup();
        const onValueChange = jest.fn();
        render(
            <ToggleGroup multiple defaultValue={['indoor']} onValueChange={onValueChange}>
                <Pill value="indoor">Indoor</Pill>
                <Pill value="outdoor">{LABEL}</Pill>
            </ToggleGroup>,
        );

        const pill = screen.getByRole('button', { name: LABEL });

        await user.click(pill);

        expect(onValueChange).toHaveBeenCalledTimes(1);
        expect(onValueChange).toHaveBeenCalledWith(['indoor', 'outdoor'], expect.anything());
    });

    it('adds its className to the button', () => {
        render(<Pill className="custom-pill">{LABEL}</Pill>);

        const pill = screen.getByRole('button', { name: LABEL });

        expect(pill).toHaveClass(css.pill, 'custom-pill');
    });

    it('adds the class from a className callback only while pressed', async () => {
        const user = userEvent.setup();
        render(<Pill className={state => (state.pressed ? 'pressed-pill' : undefined)}>{LABEL}</Pill>);

        const pill = screen.getByRole('button', { name: LABEL });

        expect(pill).toHaveClass(css.pill);
        expect(pill).not.toHaveClass('pressed-pill');

        await user.click(pill);

        expect(pill).toHaveClass(css.pill, 'pressed-pill');
    });

    it('has no accessibility violations', async () => {
        render(
            <>
                <Pill>{LABEL}</Pill>
                <Pill defaultPressed>{LABEL}</Pill>
                <Pill disabled>{LABEL}</Pill>
            </>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
