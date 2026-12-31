// Generated from OptionCardGroup.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { runAxe } from '@/utils/run-axe';
import { Form } from '@/components/atoms/form/Form';
import { OptionCardGroup } from './OptionCardGroup';
import labelCss from '@/components/atoms/label/Label.module.scss';

const LEGEND = 'Extras';
const IMAGE = '/extra.jpg';
const OPTIONS = [
    { value: 'gift-wrap', label: 'Gift wrap', price: '€5', image: { src: IMAGE } },
    { value: 'card', label: 'Greeting card', price: '€3', image: { src: IMAGE } },
];

describe('OptionCardGroup', () => {
    it('renders a group named by its legend', () => {
        render(<OptionCardGroup legend={LEGEND} options={OPTIONS} />);

        const group = screen.getByRole('group', { name: LEGEND });

        expect(group).toBeInTheDocument();
    });

    it('renders a card for each option', () => {
        render(<OptionCardGroup legend={LEGEND} options={OPTIONS} />);

        const checkboxes = screen.getAllByRole('checkbox');

        expect(checkboxes).toHaveLength(OPTIONS.length);
    });

    it('describes the group with its description', () => {
        render(<OptionCardGroup legend={LEGEND} description="Pick as many as you like." options={OPTIONS} />);

        const group = screen.getByRole('group', { name: LEGEND });

        expect(group).toHaveAccessibleDescription('Pick as many as you like.');
    });

    it('checks the cards of its defaultValue', () => {
        render(<OptionCardGroup legend={LEGEND} options={OPTIONS} defaultValue={['card']} />);

        const checkbox = screen.getByRole('checkbox', { name: 'Greeting card €3' });

        expect(checkbox).toBeChecked();
    });

    it('submits the checked values under its name', async () => {
        const user = userEvent.setup();
        const onFormSubmit = jest.fn();
        render(
            <Form onFormSubmit={onFormSubmit}>
                <OptionCardGroup legend={LEGEND} name="extras" options={OPTIONS} />
                <button type="submit">Send</button>
            </Form>,
        );

        const checkbox = screen.getByRole('checkbox', { name: 'Gift wrap €5' });
        const submitButton = screen.getByRole('button', { name: 'Send' });

        await user.click(checkbox);
        await user.click(submitButton);

        expect(onFormSubmit).toHaveBeenCalledTimes(1);
        expect(onFormSubmit).toHaveBeenCalledWith({ extras: ['gift-wrap'] }, expect.anything());
    });

    it('shows its cards invalid with an error', () => {
        render(<OptionCardGroup legend={LEGEND} options={OPTIONS} error="Pick at least one." />);

        const checkbox = screen.getByRole('checkbox', { name: 'Gift wrap €5' });

        expect(checkbox).toHaveAttribute('aria-invalid', 'true');
    });

    it('shows its error', () => {
        render(<OptionCardGroup legend={LEGEND} options={OPTIONS} error="Pick at least one." />);

        const error = screen.getByText('Pick at least one.');

        expect(error).toBeInTheDocument();
    });

    it.each([{ error: '' }, { error: [''] }])('is invalid without a message for %j', ({ error }) => {
        render(<OptionCardGroup legend={LEGEND} options={OPTIONS} error={error} />);

        const group = screen.getByRole('group', { name: LEGEND });
        const [firstOption] = screen.getAllByRole('checkbox');

        expect(firstOption).toHaveAttribute('aria-invalid', 'true');
        expect(group).not.toHaveAccessibleDescription();
    });

    it.each([{ error: null }, { error: [] }])("isn't invalid for %j", ({ error }) => {
        render(<OptionCardGroup legend={LEGEND} options={OPTIONS} error={error} />);

        const [firstOption] = screen.getAllByRole('checkbox');

        expect(firstOption).not.toHaveAttribute('aria-invalid');
    });

    it('shows no error while disabled', () => {
        render(<OptionCardGroup legend={LEGEND} options={OPTIONS} disabled error="Pick at least one." />);

        const group = screen.getByRole('group', { name: LEGEND });
        const checkbox = screen.getByRole('checkbox', { name: 'Gift wrap €5' });

        expect(group).not.toHaveAccessibleDescription();
        expect(checkbox).not.toHaveAttribute('aria-invalid');
    });

    it('disables a disabled option', () => {
        render(<OptionCardGroup legend={LEGEND} options={[{ ...OPTIONS[0], disabled: true }, OPTIONS[1]]} />);

        const checkbox = screen.getByRole('checkbox', { name: 'Gift wrap €5' });

        expect(checkbox).toHaveAttribute('aria-disabled', 'true');
    });

    it('marks its legend read-only while readOnly', () => {
        render(<OptionCardGroup legend={LEGEND} options={OPTIONS} readOnly />);

        const legend = screen.getByText(LEGEND);

        expect(legend).toHaveClass(labelCss['read-only']);
    });

    it('marks its options read-only while readOnly', () => {
        render(<OptionCardGroup legend={LEGEND} options={OPTIONS} readOnly />);

        const checkbox = screen.getByRole('checkbox', { name: 'Gift wrap €5' });

        expect(checkbox).toHaveAttribute('aria-readonly', 'true');
    });

    it("can't change any option while readOnly", async () => {
        const user = userEvent.setup();
        render(<OptionCardGroup legend={LEGEND} options={OPTIONS} defaultValue={['card']} readOnly />);

        const giftWrapCheckbox = screen.getByRole('checkbox', { name: 'Gift wrap €5' });
        const cardCheckbox = screen.getByRole('checkbox', { name: 'Greeting card €3' });

        await user.click(giftWrapCheckbox);
        await user.click(cardCheckbox);

        expect(giftWrapCheckbox).not.toBeChecked();
        expect(cardCheckbox).toBeChecked();
    });

    it('hides the label of an option with labelSrOnly visually', () => {
        render(<OptionCardGroup legend={LEGEND} options={[{ ...OPTIONS[0], labelSrOnly: true }, OPTIONS[1]]} />);

        const label = screen.getByText('Gift wrap');

        expect(label).toHaveClass('sr-only');
    });

    it('sizes the card images one, two, three and four across', () => {
        render(<OptionCardGroup legend={LEGEND} options={OPTIONS} />);

        const [image] = screen.getAllByRole('presentation');

        expect(image).toHaveAttribute(
            'sizes',
            '(min-width: 992px) 25vw, (min-width: 768px) 33vw, (min-width: 576px) 50vw, 100vw',
        );
    });

    it('adds its className to the group root', () => {
        render(<OptionCardGroup legend={LEGEND} options={OPTIONS} className="extra" />);

        const group = screen.getByRole('group', { name: LEGEND });

        expect(group.parentElement).toHaveClass('extra');
    });

    it('points its ref at the first option', () => {
        const ref = createRef<HTMLElement>();
        render(<OptionCardGroup ref={ref} legend={LEGEND} options={OPTIONS} />);

        const [firstCheckbox] = screen.getAllByRole('checkbox');

        expect(ref.current).toBe(firstCheckbox);
    });

    it('skips a disabled option for its ref', () => {
        const ref = createRef<HTMLElement>();
        const [firstOption, ...otherOptions] = OPTIONS;
        render(
            <OptionCardGroup
                ref={ref}
                legend={LEGEND}
                options={[{ ...firstOption, disabled: true }, ...otherOptions]}
            />,
        );

        const [, secondCheckbox] = screen.getAllByRole('checkbox');

        expect(ref.current).toBe(secondCheckbox);
    });

    it('is a radio group named by its legend and described by its description with type "radio"', () => {
        render(<OptionCardGroup type="radio" legend={LEGEND} description="Pick one." options={OPTIONS} />);

        const group = screen.getByRole('radiogroup', { name: LEGEND });
        const radios = screen.getAllByRole('radio');

        expect(group).toHaveAccessibleDescription('Pick one.');
        expect(radios).toHaveLength(OPTIONS.length);
    });

    it('only has one card chosen with type "radio", and submits its value under its name', async () => {
        const user = userEvent.setup();
        const onFormSubmit = jest.fn();
        const onValueChange = jest.fn();
        render(
            <Form onFormSubmit={onFormSubmit}>
                <OptionCardGroup
                    type="radio"
                    legend={LEGEND}
                    name="extra"
                    options={OPTIONS}
                    defaultValue="gift-wrap"
                    onValueChange={onValueChange}
                />
                <button type="submit">Send</button>
            </Form>,
        );

        const giftWrapRadio = screen.getByRole('radio', { name: 'Gift wrap €5' });
        const cardRadio = screen.getByRole('radio', { name: 'Greeting card €3' });
        const submitButton = screen.getByRole('button', { name: 'Send' });

        expect(giftWrapRadio).toBeChecked();

        await user.click(cardRadio);
        await user.click(submitButton);

        expect(cardRadio).toBeChecked();
        expect(giftWrapRadio).not.toBeChecked();
        expect(onValueChange).toHaveBeenCalledTimes(1);
        expect(onValueChange).toHaveBeenCalledWith('card', expect.anything());
        expect(onFormSubmit).toHaveBeenCalledWith({ extra: 'card' }, expect.anything());
    });

    it('chooses the card of its value with type "radio"', () => {
        const { rerender } = render(
            <OptionCardGroup type="radio" legend={LEGEND} options={OPTIONS} value="card" onValueChange={jest.fn()} />,
        );

        const giftWrapRadio = screen.getByRole('radio', { name: 'Gift wrap €5' });
        const cardRadio = screen.getByRole('radio', { name: 'Greeting card €3' });

        expect(cardRadio).toBeChecked();

        rerender(
            <OptionCardGroup
                type="radio"
                legend={LEGEND}
                options={OPTIONS}
                value="gift-wrap"
                onValueChange={jest.fn()}
            />,
        );

        expect(giftWrapRadio).toBeChecked();
        expect(cardRadio).not.toBeChecked();
    });

    it('moves between the cards with the arrow keys, and is one step for Tab, with type "radio"', async () => {
        const user = userEvent.setup();
        render(
            <>
                <OptionCardGroup type="radio" legend={LEGEND} options={OPTIONS} defaultValue="gift-wrap" />
                <button type="button">Next</button>
            </>,
        );

        const giftWrapRadio = screen.getByRole('radio', { name: 'Gift wrap €5' });
        const cardRadio = screen.getByRole('radio', { name: 'Greeting card €3' });
        const nextButton = screen.getByRole('button', { name: 'Next' });

        await user.tab();

        expect(giftWrapRadio).toHaveFocus();

        await user.keyboard('{ArrowRight}');

        expect(cardRadio).toHaveFocus();
        expect(cardRadio).toBeChecked();

        await user.tab();

        expect(nextButton).toHaveFocus();
    });

    it('doesn\'t submit a required group with type "radio" and no card chosen, and marks it invalid', async () => {
        const user = userEvent.setup();
        const onFormSubmit = jest.fn();
        render(
            <Form onFormSubmit={onFormSubmit}>
                <OptionCardGroup type="radio" legend={LEGEND} name="extra" required options={OPTIONS} />
                <button type="submit">Send</button>
            </Form>,
        );

        const giftWrapRadio = screen.getByRole('radio', { name: 'Gift wrap €5' });
        const submitButton = screen.getByRole('button', { name: 'Send' });

        await user.click(submitButton);

        expect(onFormSubmit).not.toHaveBeenCalled();
        expect(giftWrapRadio).toHaveAttribute('aria-invalid', 'true');
        expect(giftWrapRadio).toHaveAttribute('data-invalid');
    });

    it('can\'t change the chosen card while readOnly with type "radio"', async () => {
        const user = userEvent.setup();
        render(<OptionCardGroup type="radio" legend={LEGEND} options={OPTIONS} defaultValue="card" readOnly />);

        const group = screen.getByRole('radiogroup', { name: LEGEND });
        const giftWrapRadio = screen.getByRole('radio', { name: 'Gift wrap €5' });
        const cardRadio = screen.getByRole('radio', { name: 'Greeting card €3' });

        await user.click(giftWrapRadio);

        expect(group).toHaveAttribute('aria-readonly', 'true');
        expect(giftWrapRadio).toHaveAttribute('data-readonly');
        expect(giftWrapRadio).not.toBeChecked();
        expect(cardRadio).toBeChecked();
    });

    it('focuses the chosen card through its ref with type "radio"', () => {
        const ref = createRef<HTMLInputElement>();
        render(<OptionCardGroup ref={ref} type="radio" legend={LEGEND} options={OPTIONS} defaultValue="card" />);

        const cardRadio = screen.getByRole('radio', { name: 'Greeting card €3' });
        act(() => ref.current?.focus());

        expect(cardRadio).toHaveFocus();
    });

    it('only types the props that go with its type', () => {
        const groups = [
            // @ts-expect-error: one choice is one value
            <OptionCardGroup key="radio" type="radio" legend={LEGEND} options={OPTIONS} defaultValue={['card']} />,
            // @ts-expect-error: several choices are a list
            <OptionCardGroup key="checkbox" type="checkbox" legend={LEGEND} options={OPTIONS} defaultValue="card" />,
            // @ts-expect-error: several choices are a list, also without a type
            <OptionCardGroup key="default" legend={LEGEND} options={OPTIONS} defaultValue="card" />,
            // @ts-expect-error: checkboxes can't be required as a group
            <OptionCardGroup key="required" legend={LEGEND} options={OPTIONS} required />,
        ];

        expect(groups).toBeDefined();
    });

    it('has no accessibility violations', async () => {
        render(
            <>
                <OptionCardGroup legend={LEGEND} options={OPTIONS} />
                <OptionCardGroup legend={LEGEND} options={OPTIONS} disabled />
                <OptionCardGroup legend={LEGEND} options={OPTIONS} error="Pick at least one." />
                <OptionCardGroup type="radio" legend={LEGEND} options={OPTIONS} defaultValue="card" />
                <OptionCardGroup type="radio" legend={LEGEND} options={OPTIONS} disabled />
                <OptionCardGroup type="radio" legend={LEGEND} options={OPTIONS} defaultValue="card" readOnly />
                <OptionCardGroup type="radio" legend={LEGEND} options={OPTIONS} error="Pick one." />
            </>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
