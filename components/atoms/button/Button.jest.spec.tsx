// Generated from Button.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { runAxe } from '@/utils/run-axe';
import type { ComponentProps } from 'react';
import type { ButtonVariant } from '@/types/button';
import { Button } from './Button';
import css from './Button.module.scss';

/** A Record, so a variant added to ButtonVariant fails typecheck here until the class specs below cover it. */
const VARIANT_KEYS: Record<Exclude<ButtonVariant, 'unstyled'>, true> = {
    primary: true,
    secondary: true,
    tertiary: true,
    link: true,
    'inline-link': true,
    destructive: true,
};
const VARIANTS = Object.keys(VARIANT_KEYS) as (keyof typeof VARIANT_KEYS)[];

describe('Button', () => {
    it('renders a native button of type button', () => {
        render(<Button>Send</Button>);

        const button = screen.getByRole('button', { name: 'Send' });

        expect(button.tagName).toBe('BUTTON');
        expect(button).toHaveAttribute('type', 'button');
    });

    it('keeps a type the consumer sets', () => {
        render(<Button type="submit">Send</Button>);

        const button = screen.getByRole('button', { name: 'Send' });

        expect(button).toHaveAttribute('type', 'submit');
    });

    it.each(VARIANTS)('renders the %s variant with its class', variant => {
        render(<Button variant={variant}>Send</Button>);

        const button = screen.getByRole('button', { name: 'Send' });
        const otherVariantClasses = VARIANTS.filter(other => other !== variant).map(other => css[other]);

        expect(button).toHaveClass(css.button, css[variant]);
        expect(button).not.toHaveClass(...otherVariantClasses);
    });

    it('renders the primary variant by default', () => {
        render(<Button>Send</Button>);

        const button = screen.getByRole('button', { name: 'Send' });
        const otherVariantClasses = VARIANTS.filter(other => other !== 'primary').map(other => css[other]);

        expect(button).toHaveClass(css.button, css.primary);
        expect(button).not.toHaveClass(...otherVariantClasses);
    });

    it("has the reset and the consumer's class, but no look, with the unstyled variant", () => {
        render(
            <Button variant="unstyled" className="own-look">
                Send
            </Button>,
        );

        const button = screen.getByRole('button');

        expect(button).toHaveClass(css.unstyled, 'own-look');
        expect(button).not.toHaveClass(css.button);
    });

    it('has no icon-only square with the unstyled variant', () => {
        render(<Button variant="unstyled" iconOnly icon={<svg />} aria-label="Close" />);

        const button = screen.getByRole('button', { name: 'Close' });

        expect(button).toHaveClass(css.unstyled);
        expect(button).not.toHaveClass(css['icon-only']);
    });

    it('keeps its behaviour with the unstyled variant', async () => {
        const user = userEvent.setup();
        const onClick = jest.fn();

        render(
            <Button variant="unstyled" disabled focusableWhenDisabled onClick={onClick}>
                Send
            </Button>,
        );

        const button = screen.getByRole('button');

        await user.tab();
        await user.click(button);

        expect(button).toHaveFocus();
        expect(button).toHaveAttribute('aria-disabled', 'true');
        expect(onClick).not.toHaveBeenCalled();
    });

    it('adds the icon-only class to an icon-only button only', () => {
        render(
            <>
                <Button iconOnly icon={<svg />} aria-label="Close" />
                <Button icon={<svg />}>Send</Button>
            </>,
        );

        const iconOnlyButton = screen.getByRole('button', { name: 'Close' });
        const textButton = screen.getByRole('button', { name: 'Send' });

        expect(iconOnlyButton).toHaveClass(css['icon-only']);
        expect(textButton).not.toHaveClass(css['icon-only']);
    });

    it('keeps a disabled button from being clicked', async () => {
        const user = userEvent.setup();
        const onClick = jest.fn();

        render(
            <Button disabled onClick={onClick}>
                Send
            </Button>,
        );

        const button = screen.getByRole('button', { name: 'Send' });

        await user.click(button);

        expect(button).toBeDisabled();
        expect(onClick).not.toHaveBeenCalled();
    });

    describe('icon', () => {
        it('puts the icon before the text by default', () => {
            render(<Button icon={<svg data-testid="icon" />}>Send</Button>);

            const button = screen.getByRole('button', { name: 'Send' });
            const icon = screen.getByTestId('icon');
            const iconSlot = icon.parentElement;

            expect(button.firstChild).toBe(iconSlot);
            expect(button.lastChild).not.toBe(iconSlot);
        });

        it('puts the icon after the text at iconPosition end', () => {
            render(
                <Button icon={<svg data-testid="icon" />} iconPosition="end">
                    Send
                </Button>,
            );

            const button = screen.getByRole('button', { name: 'Send' });
            const icon = screen.getByTestId('icon');
            const iconSlot = icon.parentElement;

            expect(button.firstChild).not.toBe(iconSlot);
            expect(button.lastChild).toBe(iconSlot);
        });

        it.each(['start', 'end'] as const)(
            'renders the icon in one slot only at %s, hidden from screen readers',
            iconPosition => {
                render(
                    <Button icon={<svg data-testid="icon" />} iconPosition={iconPosition}>
                        Send
                    </Button>,
                );

                const icons = screen.getAllByTestId('icon');
                const iconSlot = icons[0].parentElement;

                expect(icons).toHaveLength(1);
                expect(iconSlot).toHaveClass(css.icon);
                expect(iconSlot).toHaveAttribute('aria-hidden', 'true');
            },
        );
    });

    it('renders through the render prop, leaving the call to Base UI', () => {
        const renderDiv = jest.fn((props: ComponentProps<'div'>) => <div {...props} />);

        render(
            <Button render={renderDiv} nativeButton={false}>
                Send
            </Button>,
        );

        const button = screen.getByRole('button', { name: 'Send' });

        expect(button.tagName).toBe('DIV');
        expect(renderDiv).toHaveBeenCalledTimes(1);
    });

    it('only types a render prop that says whether it renders a native button', () => {
        // @ts-expect-error: a render prop needs nativeButton
        const withoutNativeButton = <Button render={<div />}>Send</Button>;
        // @ts-expect-error: nativeButton without a render prop has nothing to describe
        const withoutRender = <Button nativeButton={false}>Send</Button>;

        expect(withoutNativeButton).toBeDefined();
        expect(withoutRender).toBeDefined();
    });

    it('names an icon-only button by its aria-label and hides the icon', () => {
        render(<Button iconOnly icon={<svg data-testid="icon" />} aria-label="Close" />);

        const button = screen.getByRole('button', { name: 'Close' });
        const icon = screen.getByTestId('icon');

        expect(button).toContainElement(icon);
        expect(icon.parentElement).toHaveAttribute('aria-hidden', 'true');
    });

    it('only types an icon-only button that has an aria-label and no text', () => {
        // @ts-expect-error: an icon-only button needs an aria-label
        const withoutLabel = <Button iconOnly icon={<svg />} />;
        const withText = (
            // @ts-expect-error: an icon-only button has no text
            <Button iconOnly icon={<svg />} aria-label="Close">
                Close
            </Button>
        );

        // @ts-expect-error: an inline link sits in running text, so it can't be icon-only
        const inlineLink = <Button variant="inline-link" iconOnly icon={<svg />} aria-label="Close" />;

        expect(withoutLabel).toBeDefined();
        expect(withText).toBeDefined();
        expect(inlineLink).toBeDefined();
    });

    describe('loading', () => {
        it('stays focusable but cannot be clicked', async () => {
            const user = userEvent.setup();
            const onClick = jest.fn();

            render(
                <Button loading onClick={onClick}>
                    Sending…
                </Button>,
            );

            const button = screen.getByRole('button', { name: 'Sending…' });

            await user.tab();
            await user.click(button);

            expect(button).toHaveFocus();
            expect(button).toHaveAttribute('aria-disabled', 'true');
            expect(onClick).not.toHaveBeenCalled();
        });

        it('shows a spinner hidden from screen readers in place of the icon, and marks itself busy', () => {
            render(
                <Button loading icon={<svg data-testid="icon" />}>
                    Sending…
                </Button>,
            );

            const button = screen.getByRole('button', { name: 'Sending…' });
            const icon = screen.queryByTestId('icon');
            const iconSlot = button.firstElementChild;

            expect(button).toHaveAttribute('aria-busy', 'true');
            expect(icon).toBeNull();
            expect(iconSlot).toHaveAttribute('aria-hidden', 'true');
            expect(iconSlot?.querySelector('svg')).not.toBeNull();
        });

        it('passes its disabled state to className and style functions', () => {
            render(
                <Button
                    loading
                    className={state => (state.disabled ? 'is-disabled' : undefined)}
                    style={state => (state.disabled ? { opacity: 0.5 } : undefined)}
                >
                    Sending…
                </Button>,
            );

            const button = screen.getByRole('button', { name: 'Sending…' });

            expect(button).toHaveClass('is-disabled');
            expect(button).toHaveStyle({ opacity: '0.5' });
        });

        it('stays focusable but cannot be clicked with disabled={false}', async () => {
            const user = userEvent.setup();
            const onClick = jest.fn();

            render(
                <Button loading disabled={false} onClick={onClick}>
                    Sending…
                </Button>,
            );

            const button = screen.getByRole('button', { name: 'Sending…' });

            await user.tab();
            await user.click(button);

            expect(button).toHaveFocus();
            expect(onClick).not.toHaveBeenCalled();
        });
    });

    it('has no accessibility violations', async () => {
        render(
            <>
                <Button>Send</Button>
                <Button disabled>Send</Button>
                <Button loading>Send</Button>
            </>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
