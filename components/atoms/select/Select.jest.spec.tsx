// Generated from Select.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Field } from '@base-ui/react/field';
import { runAxe } from '@/utils/run-axe';
import { DICTIONARIES } from '@/dictionary/dictionaries';
import { Select } from './Select';
import css from './Select.module.scss';

const { t } = DICTIONARIES.en;

const LABEL = 'Food';
const HINT = 'You can change this later.';
const PLACEHOLDER = 'Choose a food';

const OPTIONS = [
    { label: 'Apple', value: 'apple' },
    { label: 'Banana', value: 'banana' },
    { label: 'Cherry', value: 'cherry' },
];

const NO_OPTIONS_TEXT = 'No food found';

const OPTIONS_WITH_DISABLED_BANANA = [
    { label: 'Apple', value: 'apple' },
    { label: 'Banana', value: 'banana', disabled: true },
    { label: 'Cherry', value: 'cherry' },
];

const GROUPED_OPTIONS = [
    {
        label: 'Fruit',
        options: [
            { label: 'Apple', value: 'apple' },
            { label: 'Cherry', value: 'cherry' },
        ],
    },
    {
        label: 'Vegetables',
        options: [
            { label: 'Carrot', value: 'carrot' },
            { label: 'Leek', value: 'leek' },
        ],
    },
    {
        label: 'Other',
        options: [{ label: 'Bread', value: 'bread' }],
    },
];

// Two options share a label, told apart by their value.
const DUPLICATE_LABEL_OPTIONS = [
    { label: 'Other', value: 'other-fruit' },
    { label: 'Other', value: 'other-vegetable' },
];

type CancelableEventDetails = { cancel: () => void };

describe('Select', () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe('with a pointer', () => {
        it('opens the list and selects the clicked option', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(<Select options={OPTIONS} placeholder={PLACEHOLDER} onValueChange={onValueChange} />);

            const trigger = screen.getByRole('combobox');

            expect(trigger).toHaveTextContent(PLACEHOLDER);

            await user.click(trigger);

            const bananaOption = await screen.findByRole('option', { name: 'Banana' });

            expect(trigger).toHaveAttribute('aria-expanded', 'true');

            await user.click(bananaOption);

            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith('banana');
            expect(trigger).toHaveTextContent('Banana');
            expect(trigger).toHaveAttribute('aria-expanded', 'false');
        });

        it('stays closed when onOpenChange cancels opening', async () => {
            const user = userEvent.setup();
            const onOpenChange = jest.fn((_open: boolean, eventDetails: CancelableEventDetails) => {
                eventDetails.cancel();
            });
            render(<Select options={OPTIONS} onOpenChange={onOpenChange} />);

            const trigger = screen.getByRole('combobox');
            await user.click(trigger);

            await waitFor(() => expect(onOpenChange).toHaveBeenCalledTimes(1));
            expect(trigger).toHaveAttribute('aria-expanded', 'false');
        });
    });

    describe('with a keyboard', () => {
        it('opens the list and selects the highlighted option', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(<Select options={OPTIONS} placeholder={PLACEHOLDER} onValueChange={onValueChange} />);

            const trigger = screen.getByRole('combobox');

            await user.tab();

            expect(trigger).toHaveFocus();

            await user.keyboard('{ArrowDown}');

            const appleOption = await screen.findByRole('option', { name: 'Apple' });
            const bananaOption = screen.getByRole('option', { name: 'Banana' });

            expect(trigger).toHaveAttribute('aria-expanded', 'true');

            await waitFor(() => expect(appleOption).toHaveFocus());

            await user.keyboard('{ArrowDown}');

            await waitFor(() => expect(bananaOption).toHaveFocus());

            await user.keyboard('{Enter}');

            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith('banana');
            expect(trigger).toHaveTextContent('Banana');
            expect(trigger).toHaveAttribute('aria-expanded', 'false');
        });
    });

    describe('with grouped options', () => {
        it('leaves out a group with no options', async () => {
            const user = userEvent.setup();
            render(
                <Select
                    options={[
                        { label: 'Fruit', options: [{ label: 'Apple', value: 'apple' }] },
                        { label: 'Vegetables', options: [] },
                        { label: 'Other', options: [{ label: 'Bread', value: 'bread' }] },
                    ]}
                    placeholder={PLACEHOLDER}
                />,
            );

            const trigger = screen.getByRole('combobox');

            await user.click(trigger);

            const listbox = await screen.findByRole('listbox');
            const [fruitGroup, separator, otherGroup, ...elementsAfterLastGroup] = listbox.children;
            const vegetablesLabel = screen.queryByText('Vegetables');

            expect(fruitGroup).toHaveAccessibleName('Fruit');
            expect(separator).toHaveAttribute('role', 'presentation');
            expect(otherGroup).toHaveAccessibleName('Other');
            expect(elementsAfterLastGroup).toHaveLength(0);
            expect(vegetablesLabel).not.toBeInTheDocument();
        });

        it('selects an option from a group', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(<Select options={GROUPED_OPTIONS} placeholder={PLACEHOLDER} onValueChange={onValueChange} />);

            const trigger = screen.getByRole('combobox');

            await user.click(trigger);

            const leekOption = await screen.findByRole('option', { name: 'Leek' });

            await user.click(leekOption);

            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith('leek');
            expect(trigger).toHaveTextContent('Leek');
        });
    });

    describe('with a disabled option', () => {
        it('marks the option disabled and ignores a click on it', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(
                <Select
                    options={OPTIONS_WITH_DISABLED_BANANA}
                    placeholder={PLACEHOLDER}
                    onValueChange={onValueChange}
                />,
            );

            const trigger = screen.getByRole('combobox');

            await user.click(trigger);

            const bananaOption = await screen.findByRole('option', { name: 'Banana' });
            const appleOption = screen.getByRole('option', { name: 'Apple' });

            expect(bananaOption).toHaveAttribute('aria-disabled', 'true');
            expect(appleOption).not.toHaveAttribute('aria-disabled');

            await user.click(bananaOption);

            expect(onValueChange).not.toHaveBeenCalled();
            expect(trigger).toHaveTextContent(PLACEHOLDER);
            expect(trigger).toHaveAttribute('aria-expanded', 'true');
        });

        it('ignores Enter on the option and selects the next one', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(
                <Select
                    options={OPTIONS_WITH_DISABLED_BANANA}
                    placeholder={PLACEHOLDER}
                    onValueChange={onValueChange}
                />,
            );

            const trigger = screen.getByRole('combobox');

            await user.tab();
            await user.keyboard('{ArrowDown}');

            await screen.findByRole('listbox');
            const appleOption = screen.getByRole('option', { name: 'Apple' });
            const bananaOption = screen.getByRole('option', { name: 'Banana' });
            const cherryOption = screen.getByRole('option', { name: 'Cherry' });

            await waitFor(() => expect(appleOption).toHaveFocus());

            await user.keyboard('{ArrowDown}');

            await waitFor(() => expect(bananaOption).toHaveFocus());

            await user.keyboard('{Enter}');

            expect(onValueChange).not.toHaveBeenCalled();
            expect(trigger).toHaveAttribute('aria-expanded', 'true');

            await user.keyboard('{ArrowDown}');

            await waitFor(() => expect(cherryOption).toHaveFocus());

            await user.keyboard('{Enter}');

            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith('cherry');
            expect(trigger).toHaveTextContent('Cherry');
        });
    });

    describe('with no options', () => {
        it('shows the noOptionsText below an empty list', async () => {
            const user = userEvent.setup();
            render(<Select options={[]} placeholder={PLACEHOLDER} noOptionsText={NO_OPTIONS_TEXT} />);

            const trigger = screen.getByRole('combobox');

            await user.click(trigger);

            const listbox = await screen.findByRole('listbox');
            const popup = listbox.parentElement;
            const options = within(listbox).queryAllByRole('option');
            const noOptionsMessage = screen.getByText(NO_OPTIONS_TEXT);

            expect(popup).toContainElement(noOptionsMessage);
            expect(listbox).not.toContainElement(noOptionsMessage);
            expect(options).toHaveLength(0);
        });

        it('makes the popup a group named after the noOptionsText', async () => {
            const user = userEvent.setup();
            render(<Select options={[]} placeholder={PLACEHOLDER} noOptionsText={NO_OPTIONS_TEXT} />);

            const trigger = screen.getByRole('combobox');

            await user.click(trigger);

            const listbox = await screen.findByRole('listbox');
            const popup = screen.getByRole('group', { name: NO_OPTIONS_TEXT });

            expect(popup).toContainElement(listbox);
        });

        it("names the popup after the dictionary's noOptionsText when none is passed", async () => {
            const user = userEvent.setup();
            render(<Select options={[]} placeholder={PLACEHOLDER} />);

            const trigger = screen.getByRole('combobox');

            await user.click(trigger);

            const listbox = await screen.findByRole('listbox');
            const popup = screen.getByRole('group', { name: t('select.noOptions') });

            expect(popup).toContainElement(listbox);
        });

        it('names the popup after the noOptionsText, with no group label, when every group is empty', async () => {
            const user = userEvent.setup();
            render(
                <Select
                    options={[{ label: 'Fruit', options: [] }]}
                    placeholder={PLACEHOLDER}
                    noOptionsText={NO_OPTIONS_TEXT}
                />,
            );

            const trigger = screen.getByRole('combobox');

            await user.click(trigger);

            const listbox = await screen.findByRole('listbox');
            const popup = screen.getByRole('group', { name: NO_OPTIONS_TEXT });
            const groupLabel = screen.queryByText('Fruit');

            expect(popup).toContainElement(listbox);
            expect(groupLabel).not.toBeInTheDocument();
        });

        it('leaves the popup as Base UI renders it while there are options', async () => {
            const user = userEvent.setup();
            render(<Select options={OPTIONS} placeholder={PLACEHOLDER} noOptionsText={NO_OPTIONS_TEXT} />);

            const trigger = screen.getByRole('combobox');

            await user.click(trigger);

            const listbox = await screen.findByRole('listbox');
            const popup = listbox.parentElement;
            const noOptionsMessage = screen.queryByText(NO_OPTIONS_TEXT);

            expect(popup).toHaveAttribute('role', 'presentation');
            expect(popup).not.toHaveAttribute('aria-labelledby');
            expect(noOptionsMessage).not.toBeInTheDocument();
        });
    });

    describe('with options that share a label', () => {
        it('selects the option that was picked', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(
                <Select options={DUPLICATE_LABEL_OPTIONS} placeholder={PLACEHOLDER} onValueChange={onValueChange} />,
            );

            const trigger = screen.getByRole('combobox');

            await user.click(trigger);

            const [, secondOption] = await screen.findAllByRole('option', { name: 'Other' });

            await user.click(secondOption);

            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith('other-vegetable');
        });
    });

    describe('with multiple', () => {
        it('lists the selected labels in the trigger', () => {
            render(
                <Select
                    multiple
                    options={OPTIONS}
                    placeholder={PLACEHOLDER}
                    defaultValue={['apple', 'banana', 'cherry']}
                />,
            );

            const trigger = screen.getByRole('combobox');

            expect(trigger).toHaveTextContent('Apple, Banana, and Cherry');
        });

        it('shows the number of selected options with showCount', () => {
            render(
                <Select
                    multiple
                    showCount
                    options={OPTIONS}
                    placeholder={PLACEHOLDER}
                    defaultValue={['apple', 'banana']}
                />,
            );

            const trigger = screen.getByRole('combobox');

            expect(trigger).toHaveTextContent(new RegExp(`^${t('select.countLabel.plural', { count: 2 })}$`));
        });

        it('shows the singular with one selected option and showCount', () => {
            render(<Select multiple showCount options={OPTIONS} placeholder={PLACEHOLDER} defaultValue={['apple']} />);

            const trigger = screen.getByRole('combobox');

            expect(trigger).toHaveTextContent(new RegExp(`^${t('select.countLabel.singular', { count: 1 })}$`));
        });

        it('shows its own countLabel with showCount', () => {
            render(
                <Select
                    multiple
                    showCount
                    countLabel={({ count }) => `${count} ${count === 1 ? 'fruit' : 'fruits'}`}
                    options={OPTIONS}
                    placeholder={PLACEHOLDER}
                    defaultValue={['apple', 'banana']}
                />,
            );

            const trigger = screen.getByRole('combobox');

            expect(trigger).toHaveTextContent(/^2 fruits$/);
        });

        it('shows the placeholder with showCount and nothing selected', () => {
            render(<Select multiple showCount options={OPTIONS} placeholder={PLACEHOLDER} />);

            const trigger = screen.getByRole('combobox');

            expect(trigger).toHaveTextContent(PLACEHOLDER);
        });

        it('shows the selected label, not a count, with showCount but no multiple', () => {
            render(<Select showCount options={OPTIONS} placeholder={PLACEHOLDER} defaultValue="apple" />);

            const trigger = screen.getByRole('combobox');

            expect(trigger).toHaveTextContent(/^Apple$/);
        });

        it('shows the selected label, not a count, with countLabel but no multiple', () => {
            render(
                <Select
                    countLabel={({ count }) => `${count} ${count === 1 ? 'fruit' : 'fruits'}`}
                    options={OPTIONS}
                    placeholder={PLACEHOLDER}
                    defaultValue="apple"
                />,
            );

            const trigger = screen.getByRole('combobox');

            expect(trigger).toHaveTextContent(/^Apple$/);
        });

        it('toggles an indicator on click and keeps the list open', async () => {
            const user = userEvent.setup();
            render(<Select multiple options={OPTIONS} placeholder={PLACEHOLDER} defaultValue={['apple']} />);

            const trigger = screen.getByRole('combobox');

            await user.click(trigger);

            const appleOption = await screen.findByRole('option', { name: 'Apple' });
            const cherryOption = screen.getByRole('option', { name: 'Cherry' });
            const appleIndicator = appleOption.firstElementChild;
            const cherryIndicator = cherryOption.firstElementChild;

            await user.click(cherryOption);

            expect(cherryOption).toHaveAttribute('aria-selected', 'true');
            expect(cherryIndicator).toHaveAttribute('data-selected');
            expect(trigger).toHaveAttribute('aria-expanded', 'true');

            await user.click(appleOption);

            expect(appleOption).toHaveAttribute('aria-selected', 'false');
            expect(appleIndicator).not.toHaveAttribute('data-selected');
            expect(trigger).toHaveTextContent('Cherry');
            expect(trigger).not.toHaveTextContent('Apple');
            expect(trigger).toHaveAttribute('aria-expanded', 'true');
        });
    });

    describe('with an icon', () => {
        it('shows the icon before the value', () => {
            render(<Select options={OPTIONS} placeholder={PLACEHOLDER} icon={<svg data-testid="icon" />} />);

            const trigger = screen.getByRole('combobox');
            const icon = screen.getByTestId('icon');
            const iconSlot = trigger.firstElementChild;

            expect(iconSlot).toContainElement(icon);
        });

        it('hides the icon from assistive technology', () => {
            render(<Select options={OPTIONS} placeholder={PLACEHOLDER} icon={<svg data-testid="icon" />} />);

            const trigger = screen.getByRole('combobox');
            const iconSlot = trigger.firstElementChild;

            expect(iconSlot).toHaveAttribute('aria-hidden', 'true');
        });
    });

    it('points its chevron up while open', async () => {
        const user = userEvent.setup();
        render(<Select options={OPTIONS} placeholder={PLACEHOLDER} />);

        const trigger = screen.getByRole('combobox');
        const chevron = trigger.querySelector('svg');
        await user.click(trigger);
        await screen.findByRole('listbox');

        expect(chevron).toHaveAttribute('data-orientation', 'up');
    });

    describe('readOnly', () => {
        it("doesn't open on a click", async () => {
            const user = userEvent.setup();
            render(<Select options={OPTIONS} defaultValue="apple" readOnly />);

            const trigger = screen.getByRole('combobox');
            await user.click(trigger);

            expect(trigger).toHaveAttribute('aria-expanded', 'false');
        });

        it("doesn't open on Enter", async () => {
            const user = userEvent.setup();
            render(<Select options={OPTIONS} defaultValue="apple" readOnly />);

            const trigger = screen.getByRole('combobox');
            trigger.focus();
            await user.keyboard('{Enter}');

            expect(trigger).toHaveAttribute('aria-expanded', 'false');
        });

        it("doesn't open on ArrowDown", async () => {
            const user = userEvent.setup();
            render(<Select options={OPTIONS} defaultValue="apple" readOnly />);

            const trigger = screen.getByRole('combobox');
            trigger.focus();
            await user.keyboard('{ArrowDown}');

            expect(trigger).toHaveAttribute('aria-expanded', 'false');
        });

        it("doesn't open with defaultOpen", () => {
            render(<Select options={OPTIONS} defaultValue="apple" readOnly defaultOpen />);

            const trigger = screen.getByRole('combobox');

            expect(trigger).toHaveAttribute('aria-expanded', 'false');
        });

        it("doesn't open with a controlled open", () => {
            render(<Select options={OPTIONS} defaultValue="apple" readOnly open />);

            const trigger = screen.getByRole('combobox');

            expect(trigger).toHaveAttribute('aria-expanded', 'false');
        });

        it("doesn't report opening to onOpenChange", async () => {
            const user = userEvent.setup();
            const onOpenChange = jest.fn();
            render(<Select options={OPTIONS} defaultValue="apple" readOnly onOpenChange={onOpenChange} />);

            const trigger = screen.getByRole('combobox');
            await user.click(trigger);

            expect(onOpenChange).not.toHaveBeenCalled();
        });
    });

    describe('disabled', () => {
        it("doesn't open with defaultOpen", () => {
            render(<Select options={OPTIONS} disabled defaultOpen />);

            const trigger = screen.getByRole('combobox');

            expect(trigger).toHaveAttribute('aria-expanded', 'false');
        });

        it('closes once it is disabled', async () => {
            const user = userEvent.setup();
            const { rerender } = render(<Select options={OPTIONS} />);

            const trigger = screen.getByRole('combobox');
            await user.click(trigger);
            await screen.findByRole('option', { name: 'Apple' });

            rerender(<Select options={OPTIONS} disabled />);

            expect(trigger).toHaveAttribute('aria-expanded', 'false');
        });

        it("doesn't open with a controlled open", () => {
            render(<Select options={OPTIONS} disabled open />);

            const trigger = screen.getByRole('combobox');

            expect(trigger).toHaveAttribute('aria-expanded', 'false');
        });
    });

    it('is named and described by its own aria props', () => {
        render(
            <>
                <p id="own-label">{LABEL}</p>
                <p id="hint">{HINT}</p>
                <Select options={OPTIONS} aria-labelledby="own-label" aria-describedby="hint" />
            </>,
        );

        const trigger = screen.getByRole('combobox');

        expect(trigger).toHaveAccessibleName(LABEL);
        expect(trigger).toHaveAccessibleDescription(HINT);
    });

    it('is named by its own aria-label', () => {
        render(<Select options={OPTIONS} aria-label={LABEL} />);

        const trigger = screen.getByRole('combobox');

        expect(trigger).toHaveAccessibleName(LABEL);
    });

    it('is invalid with its own aria-invalid', () => {
        render(<Select options={OPTIONS} aria-invalid />);

        const trigger = screen.getByRole('combobox');

        expect(trigger).toHaveAttribute('aria-invalid', 'true');
    });

    it("doesn't call its onBlur when focus moves into its popup", async () => {
        const user = userEvent.setup();
        const onBlur = jest.fn();
        render(<Select options={OPTIONS} onBlur={onBlur} />);

        const trigger = screen.getByRole('combobox');
        await user.click(trigger);
        const appleOption = await screen.findByRole('option', { name: 'Apple' });
        await waitFor(() => expect(trigger).not.toHaveFocus());

        expect(onBlur).not.toHaveBeenCalled();

        await user.click(appleOption);
        await waitFor(() => expect(trigger).toHaveFocus());
        await user.tab();

        expect(onBlur).toHaveBeenCalledTimes(1);
    });

    it('calls its own onFocus and onBlur', async () => {
        const user = userEvent.setup();
        const onFocus = jest.fn();
        const onBlur = jest.fn();
        render(<Select options={OPTIONS} onFocus={onFocus} onBlur={onBlur} />);

        await user.tab();
        await user.tab();

        expect(onFocus).toHaveBeenCalledTimes(1);
        expect(onBlur).toHaveBeenCalledTimes(1);
    });

    it('points its ref at the trigger', () => {
        const ref = createRef<HTMLButtonElement>();
        render(<Select ref={ref} options={OPTIONS} />);

        const trigger = screen.getByRole('combobox');

        expect(ref.current).toBe(trigger);
    });

    it("doesn't call a callback ref again when it renders again", () => {
        const ref = jest.fn();
        const { rerender } = render(<Select ref={ref} options={OPTIONS} placeholder="Before" />);

        rerender(<Select ref={ref} options={OPTIONS} placeholder="After" />);

        expect(ref).toHaveBeenCalledTimes(1);
    });

    it('shows the dictionary placeholder without one of its own', () => {
        render(<Select options={OPTIONS} />);

        const trigger = screen.getByRole('combobox');

        expect(trigger).toHaveTextContent(t('select.placeholder'));
    });

    it('shows its own placeholder over the dictionary one', () => {
        render(<Select options={OPTIONS} placeholder={PLACEHOLDER} />);

        const trigger = screen.getByRole('combobox');

        expect(trigger).toHaveTextContent(PLACEHOLDER);
    });

    describe('with a clear button', () => {
        it('shows the clear button when an option is selected', () => {
            render(<Select options={OPTIONS} placeholder={PLACEHOLDER} defaultValue="apple" />);

            const clearButton = screen.queryByRole('button', { name: t('clearButton.label') });

            expect(clearButton).toBeInTheDocument();
        });

        it('hides the clear button without a selected option', () => {
            render(<Select options={OPTIONS} placeholder={PLACEHOLDER} />);

            const clearButton = screen.queryByRole('button', { name: t('clearButton.label') });

            expect(clearButton).not.toBeInTheDocument();
        });

        it('empties the select when clicked', async () => {
            const user = userEvent.setup();
            render(<Select options={OPTIONS} placeholder={PLACEHOLDER} defaultValue="apple" />);

            const clearButton = screen.getByRole('button', { name: t('clearButton.label') });
            await user.click(clearButton);
            const trigger = screen.getByRole('combobox');

            expect(trigger).toHaveTextContent(PLACEHOLDER);
        });

        it('reports null to onValueChange when clicked', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(<Select options={OPTIONS} defaultValue="apple" onValueChange={onValueChange} />);

            const clearButton = screen.getByRole('button', { name: t('clearButton.label') });
            await user.click(clearButton);

            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith(null);
        });

        it('reports an empty list to onValueChange when clicked with multiple', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(<Select multiple options={OPTIONS} defaultValue={['apple']} onValueChange={onValueChange} />);

            const clearButton = screen.getByRole('button', { name: t('clearButton.label') });
            await user.click(clearButton);

            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith([]);
        });

        it('focuses the trigger when clicked', async () => {
            const user = userEvent.setup();
            render(<Select options={OPTIONS} defaultValue="apple" />);

            const clearButton = screen.getByRole('button', { name: t('clearButton.label') });
            await user.click(clearButton);
            const trigger = screen.getByRole('combobox');

            expect(trigger).toHaveFocus();
        });

        it('focuses the trigger when clicked, with a ref of its own', async () => {
            const user = userEvent.setup();
            render(<Select ref={createRef<HTMLButtonElement>()} options={OPTIONS} defaultValue="apple" />);

            const clearButton = screen.getByRole('button', { name: t('clearButton.label') });
            await user.click(clearButton);
            const trigger = screen.getByRole('combobox');

            expect(trigger).toHaveFocus();
        });

        it('reports null for a controlled value when clicked', async () => {
            const user = userEvent.setup();
            const onValueChange = jest.fn();
            render(<Select options={OPTIONS} value="apple" onValueChange={onValueChange} />);

            const clearButton = screen.getByRole('button', { name: t('clearButton.label') });
            await user.click(clearButton);

            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith(null);
        });

        it('hides the clear button while disabled', () => {
            render(<Select options={OPTIONS} defaultValue="apple" disabled />);

            const clearButton = screen.queryByRole('button', { name: t('clearButton.label') });

            expect(clearButton).not.toBeInTheDocument();
        });

        it('hides the clear button while readOnly', () => {
            render(<Select options={OPTIONS} defaultValue="apple" readOnly />);

            const clearButton = screen.queryByRole('button', { name: t('clearButton.label') });

            expect(clearButton).not.toBeInTheDocument();
        });

        it('hides the clear button when not clearable', () => {
            render(<Select options={OPTIONS} defaultValue="apple" clearable={false} />);

            const clearButton = screen.queryByRole('button', { name: t('clearButton.label') });

            expect(clearButton).not.toBeInTheDocument();
        });

        it('keeps the last option selected with multiple when not clearable', async () => {
            const user = userEvent.setup();
            render(<Select multiple options={OPTIONS} defaultValue={['apple']} clearable={false} />);

            const trigger = screen.getByRole('combobox');
            await user.click(trigger);
            const appleOption = await screen.findByRole('option', { name: 'Apple' });
            await user.click(appleOption);

            expect(appleOption).toHaveAttribute('aria-selected', 'true');
        });
    });

    describe('in a clickable parent', () => {
        it("doesn't pass a click on the disabled control to a parent's listener", async () => {
            const user = userEvent.setup();
            const onClickCard = jest.fn();
            render(
                <section aria-label="Card">
                    <Select options={OPTIONS} disabled />
                </section>,
            );

            const card = screen.getByRole('region', { name: 'Card' });
            card.addEventListener('click', onClickCard);
            const trigger = screen.getByRole('combobox');
            const control = trigger.parentElement as HTMLElement;
            await user.click(control);

            expect(onClickCard).not.toHaveBeenCalled();
        });

        it("doesn't pass a mousedown on the disabled control to a parent's listener", async () => {
            const user = userEvent.setup();
            const onMouseDownCard = jest.fn();
            render(
                <section aria-label="Card">
                    <Select options={OPTIONS} disabled />
                </section>,
            );

            const card = screen.getByRole('region', { name: 'Card' });
            card.addEventListener('mousedown', onMouseDownCard);
            const trigger = screen.getByRole('combobox');
            const control = trigger.parentElement as HTMLElement;
            await user.click(control);

            expect(onMouseDownCard).not.toHaveBeenCalled();
        });

        it("passes a pointerdown on the disabled control to a parent's listener, like a native disabled button", async () => {
            const user = userEvent.setup();
            const onPointerDownCard = jest.fn();
            render(
                <section aria-label="Card">
                    <Select options={OPTIONS} disabled />
                </section>,
            );

            const card = screen.getByRole('region', { name: 'Card' });
            card.addEventListener('pointerdown', onPointerDownCard);
            const trigger = screen.getByRole('combobox');
            const control = trigger.parentElement as HTMLElement;
            await user.click(control);

            expect(onPointerDownCard).toHaveBeenCalledTimes(1);
        });

        it("doesn't pass a click on the disabled control to a parent's onClick", async () => {
            const user = userEvent.setup();
            const onClickCard = jest.fn();
            render(
                <div role="presentation" onClick={onClickCard}>
                    <Select options={OPTIONS} disabled />
                </div>,
            );

            const trigger = screen.getByRole('combobox');
            const control = trigger.parentElement as HTMLElement;
            await user.click(control);

            expect(onClickCard).not.toHaveBeenCalled();
        });

        it("doesn't pass a mousedown on the disabled control to a parent's onMouseDown", async () => {
            const user = userEvent.setup();
            const onMouseDownCard = jest.fn();
            render(
                <div role="presentation" onMouseDown={onMouseDownCard}>
                    <Select options={OPTIONS} disabled />
                </div>,
            );

            const trigger = screen.getByRole('combobox');
            const control = trigger.parentElement as HTMLElement;
            await user.click(control);

            expect(onMouseDownCard).not.toHaveBeenCalled();
        });

        it("passes a click on the enabled trigger to a parent's listener", async () => {
            const user = userEvent.setup();
            const onClickCard = jest.fn();
            render(
                <section aria-label="Card">
                    <Select options={OPTIONS} />
                </section>,
            );

            const card = screen.getByRole('region', { name: 'Card' });
            card.addEventListener('click', onClickCard);
            const trigger = screen.getByRole('combobox');
            await user.click(trigger);

            expect(onClickCard).toHaveBeenCalledTimes(1);
        });

        it("passes a mousedown on the enabled trigger to a parent's listener", async () => {
            const user = userEvent.setup();
            const onMouseDownCard = jest.fn();
            render(
                <section aria-label="Card">
                    <Select options={OPTIONS} />
                </section>,
            );

            const card = screen.getByRole('region', { name: 'Card' });
            card.addEventListener('mousedown', onMouseDownCard);
            const trigger = screen.getByRole('combobox');
            await user.click(trigger);

            expect(onMouseDownCard).toHaveBeenCalledTimes(1);
        });
    });

    it('adds the class from a className callback to the trigger only while open', async () => {
        const user = userEvent.setup();
        render(<Select options={OPTIONS} className={state => (state.open ? 'open-select' : undefined)} />);

        const trigger = screen.getByRole('combobox');

        expect(trigger).toHaveClass(css.select);
        expect(trigger).not.toHaveClass('open-select');

        await user.click(trigger);
        await screen.findByRole('listbox');

        expect(trigger).toHaveClass(css.select, 'open-select');
    });

    it('submits nothing while disabled', () => {
        render(
            <form aria-label="Order">
                <Select options={OPTIONS} name="field" defaultValue="apple" disabled />
            </form>,
        );

        const form = screen.getByRole<HTMLFormElement>('form');

        expect([...new FormData(form)]).toEqual([]);
    });

    it('blocks its form while required and empty', () => {
        render(
            <form aria-label="Order">
                <Select options={OPTIONS} name="field" required />
            </form>,
        );

        const form = screen.getByRole<HTMLFormElement>('form');

        expect(form.checkValidity()).toBe(false);
    });

    it('leaves a disabled, required one out of form validation', () => {
        render(
            <form aria-label="Order">
                <Select options={OPTIONS} name="field" required disabled />
            </form>,
        );

        const form = screen.getByRole<HTMLFormElement>('form');

        expect(form.checkValidity()).toBe(true);
    });

    it('puts its own id on the trigger', () => {
        render(<Select options={OPTIONS} id="own-id" />);

        const trigger = screen.getByRole('combobox');

        expect(trigger).toHaveAttribute('id', 'own-id');
    });

    it('passes its data attributes on to the trigger', () => {
        render(<Select options={OPTIONS} data-track="order" />);

        const trigger = screen.getByRole('combobox');

        expect(trigger).toHaveAttribute('data-track', 'order');
    });

    it('has no accessibility violations', async () => {
        render(
            <>
                <Select options={OPTIONS} aria-label={LABEL} />
                <Select options={OPTIONS} aria-label={LABEL} disabled />
                <Field.Root invalid>
                    <Select options={OPTIONS} aria-label={LABEL} />
                </Field.Root>
            </>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });

    it('has no accessibility violations while open', async () => {
        render(<Select options={OPTIONS} aria-label={LABEL} defaultOpen />);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
