// Generated from GroupedOptions.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { Select as BaseSelect } from '@base-ui/react/select';
import { render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from '@jest/globals';
import type { GroupOptions, Option } from '../types/options';
import { GroupedOptions } from './GroupedOptions';

const GROUPS = [
    {
        label: 'Fruit',
        options: [
            { label: 'Apple', value: 'apple' },
            { label: 'Banana', value: 'banana' },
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

type SelectProps = {
    groups: GroupOptions<Option>[];
    defaultOpen?: boolean;
};

function Select(props: Readonly<SelectProps>) {
    const { groups, defaultOpen = true } = props;

    return (
        <BaseSelect.Root defaultOpen={defaultOpen}>
            <BaseSelect.Trigger />
            <BaseSelect.Portal>
                <BaseSelect.Positioner>
                    <BaseSelect.Popup>
                        <BaseSelect.List>
                            <GroupedOptions groups={groups} />
                        </BaseSelect.List>
                    </BaseSelect.Popup>
                </BaseSelect.Positioner>
            </BaseSelect.Portal>
        </BaseSelect.Root>
    );
}

describe('GroupedOptions', () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    it("puts each group's options under its label", async () => {
        render(<Select groups={GROUPS} />);

        const fruitGroup = await screen.findByRole('group', { name: 'Fruit' });
        const vegetablesGroup = screen.getByRole('group', { name: 'Vegetables' });
        const otherGroup = screen.getByRole('group', { name: 'Other' });
        const fruitOptions = within(fruitGroup).getAllByRole('option');
        const vegetablesOptions = within(vegetablesGroup).getAllByRole('option');
        const otherOptions = within(otherGroup).getAllByRole('option');

        expect(fruitOptions.map(option => option.textContent)).toEqual(['Apple', 'Banana']);
        expect(vegetablesOptions.map(option => option.textContent)).toEqual(['Carrot', 'Leek']);
        expect(otherOptions.map(option => option.textContent)).toEqual(['Bread']);
    });

    it('separates the groups, with no separator after the last', async () => {
        render(<Select groups={GROUPS} />);

        const listbox = await screen.findByRole('listbox');
        const listboxChildRoles = Array.from(listbox.children, child => child.getAttribute('role'));

        expect(listboxChildRoles).toEqual(['group', 'presentation', 'group', 'presentation', 'group']);
    });

    it('renders groups that share a label without a key clash', async () => {
        const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
        render(
            <Select
                groups={[
                    { label: 'Other', options: [{ label: 'Bread', value: 'bread' }] },
                    { label: 'Other', options: [{ label: 'Not sure yet', value: 'unknown' }] },
                ]}
            />,
        );

        const groups = await screen.findAllByRole('group', { name: 'Other' });
        const keyWarnings = consoleError.mock.calls.filter(([message]) => String(message).includes('same key'));

        expect(groups).toHaveLength(2);
        expect(keyWarnings).toHaveLength(0);
    });
});
