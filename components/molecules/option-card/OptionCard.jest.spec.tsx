// Generated from OptionCard.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { Field } from '@base-ui/react/field';
import { RadioGroup } from '@base-ui/react/radio-group';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { runAxe } from '@/utils/run-axe';
import badgeCss from '@/components/atoms/badge/Badge.module.scss';
import surfaceCss from '@/components/atoms/surface/Surface.module.scss';
import { OptionCard } from './OptionCard';
import css from './OptionCard.module.scss';

const LABEL = 'Gift wrap';
const PRICE = '€5';
const IMAGE = '/gift-wrap.jpg';

describe('OptionCard', () => {
    it('is a checkbox toggled by clicking anywhere on the card', async () => {
        const user = userEvent.setup();
        render(
            <Field.Root>
                <OptionCard image={{ src: IMAGE }} label={LABEL} price={PRICE} />
            </Field.Root>,
        );

        const checkbox = screen.getByRole('checkbox');
        const image = screen.getByRole('presentation');

        await user.click(image);

        expect(checkbox).toBeChecked();
    });

    it('is named by its label and price', () => {
        render(
            <Field.Root>
                <OptionCard image={{ src: IMAGE }} label={LABEL} price={PRICE} />
            </Field.Root>,
        );

        const checkbox = screen.getByRole('checkbox');

        expect(checkbox).toHaveAccessibleName(`${LABEL} ${PRICE}`);
    });

    it('shows its label', () => {
        render(
            <Field.Root>
                <OptionCard image={{ src: IMAGE }} label={LABEL} />
            </Field.Root>,
        );

        const label = screen.getByText(LABEL);

        expect(label).not.toHaveClass('sr-only');
    });

    it('keeps a visually hidden label as the accessible name', () => {
        render(
            <Field.Root>
                <OptionCard image={{ src: IMAGE }} label={LABEL} labelSrOnly />
            </Field.Root>,
        );

        const checkbox = screen.getByRole('checkbox');
        const label = screen.getByText(LABEL);

        expect(checkbox).toHaveAccessibleName(LABEL);
        expect(label).toHaveClass('sr-only');
    });

    it('toggles with Space', async () => {
        const user = userEvent.setup();
        render(
            <Field.Root>
                <OptionCard image={{ src: IMAGE }} label={LABEL} />
            </Field.Root>,
        );

        const checkbox = screen.getByRole('checkbox', { name: LABEL });

        await user.tab();
        await user.keyboard(' ');

        expect(checkbox).toHaveFocus();
        expect(checkbox).toBeChecked();
    });

    it('marks its checkbox checked while checked', () => {
        render(
            <Field.Root>
                <OptionCard image={{ src: IMAGE }} label={LABEL} defaultChecked />
            </Field.Root>,
        );

        const checkbox = screen.getByRole('checkbox', { name: LABEL });

        expect(checkbox).toHaveAttribute('data-checked');
    });

    it('shows its price in a Badge', () => {
        render(
            <Field.Root>
                <OptionCard image={{ src: IMAGE }} label={LABEL} price={PRICE} />
            </Field.Root>,
        );

        const price = screen.getByText(PRICE);

        expect(price).toHaveClass(badgeCss.badge);
    });

    it('shows no Badge without a price', () => {
        render(
            <Field.Root>
                <OptionCard image={{ src: IMAGE }} label={LABEL} />
            </Field.Root>,
        );

        const checkbox = screen.getByRole('checkbox', { name: LABEL });
        const card = checkbox.closest(`.${css['option-card']}`);
        const badge = card?.querySelector(`.${badgeCss.badge}`);

        expect(badge).toBeNull();
    });

    it("can't be toggled while disabled", async () => {
        const user = userEvent.setup();
        render(
            <Field.Root>
                <OptionCard image={{ src: IMAGE }} label={LABEL} disabled />
            </Field.Root>,
        );

        const checkbox = screen.getByRole('checkbox', { name: LABEL });
        const image = screen.getByRole('presentation');

        await user.click(image);

        expect(checkbox).toHaveAttribute('aria-disabled', 'true');
        expect(checkbox).not.toBeChecked();
    });

    it('shows invalid while the Field around it is invalid', () => {
        render(
            <Field.Root invalid>
                <OptionCard image={{ src: IMAGE }} label={LABEL} />
            </Field.Root>,
        );

        const checkbox = screen.getByRole('checkbox', { name: LABEL });

        expect(checkbox).toHaveAttribute('data-invalid');
    });

    it('is a Surface without padding', () => {
        render(
            <Field.Root>
                <OptionCard image={{ src: IMAGE }} label={LABEL} />
            </Field.Root>,
        );

        const checkbox = screen.getByRole('checkbox', { name: LABEL });
        const card = checkbox.closest(`.${css['option-card']}`);

        expect(card).toHaveClass(surfaceCss.surface, surfaceCss['padding-none']);
    });

    it('adds its className to the card', () => {
        render(
            <Field.Root>
                <OptionCard image={{ src: IMAGE }} label={LABEL} className="custom-card" />
            </Field.Root>,
        );

        const checkbox = screen.getByRole('checkbox', { name: LABEL });
        const card = checkbox.closest(`.${css['option-card']}`);

        expect(card).toHaveClass('custom-card');
    });

    it('is a radio with type "radio", chosen by clicking anywhere on the card', async () => {
        const user = userEvent.setup();
        render(
            <Field.Root>
                <RadioGroup>
                    <OptionCard type="radio" value="gift-wrap" image={{ src: IMAGE }} label={LABEL} price={PRICE} />
                </RadioGroup>
            </Field.Root>,
        );

        const radio = screen.getByRole('radio', { name: `${LABEL} ${PRICE}` });
        const image = screen.getByRole('presentation');

        await user.click(image);

        expect(radio).toBeChecked();
    });

    it('can\'t be chosen while disabled with type "radio"', async () => {
        const user = userEvent.setup();
        render(
            <Field.Root>
                <RadioGroup>
                    <OptionCard type="radio" value="gift-wrap" image={{ src: IMAGE }} label={LABEL} disabled />
                </RadioGroup>
            </Field.Root>,
        );

        const radio = screen.getByRole('radio', { name: LABEL });
        const image = screen.getByRole('presentation');

        await user.click(image);

        expect(radio).toHaveAttribute('aria-disabled', 'true');
        expect(radio).not.toBeChecked();
    });

    it('only types the props that go with its type', () => {
        const cards = [
            // @ts-expect-error: a radio needs a value
            <OptionCard key="value" type="radio" image={{ src: IMAGE }} label={LABEL} />,
            // @ts-expect-error: the group decides which radio is checked
            <OptionCard key="checked" type="radio" value="card" defaultChecked image={{ src: IMAGE }} label={LABEL} />,
            // @ts-expect-error: the group is read-only, not a radio
            <OptionCard key="read-only" type="radio" value="card" readOnly image={{ src: IMAGE }} label={LABEL} />,
            // @ts-expect-error: the group is required, not a radio
            <OptionCard key="required" type="radio" value="card" required image={{ src: IMAGE }} label={LABEL} />,
        ];

        expect(cards).toBeDefined();
    });

    it('has no accessibility violations', async () => {
        render(
            <>
                <Field.Root>
                    <OptionCard image={{ src: IMAGE }} label={LABEL} price={PRICE} />
                </Field.Root>
                <Field.Root disabled>
                    <OptionCard image={{ src: IMAGE }} label={LABEL} />
                </Field.Root>
                <Field.Root invalid>
                    <OptionCard image={{ src: IMAGE }} label={LABEL} />
                </Field.Root>
                {[{}, { disabled: true }, { invalid: true }].map((fieldProps, index) => (
                    <Field.Root key={index} {...fieldProps}>
                        <RadioGroup aria-label="Wrapping">
                            <OptionCard type="radio" value="gift-wrap" image={{ src: IMAGE }} label={LABEL} />
                        </RadioGroup>
                    </Field.Root>
                ))}
            </>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
