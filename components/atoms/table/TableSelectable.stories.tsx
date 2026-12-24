import type { Meta, StoryObj } from '@storybook/nextjs';
import { useState } from 'react';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Button } from '../button/Button';
import type { Order } from './story-examples/orders';
import { ORDERS_META } from './story-examples/orders-meta';
import { SelectableOrders } from './story-examples/selectable-orders/SelectableOrders';
import { Table } from './Table';

function SavingOrders() {
    const [isSaving, setIsSaving] = useState(false);

    function onClickSaveButton() {
        setIsSaving(true);
        setTimeout(() => setIsSaving(false), 2000);
    }

    return (
        <>
            <ExampleGroup layout="full-width">
                <SelectableOrders initialSelectedItems={[1, 3]} disabledItems={[2]} disabled={isSaving} />
            </ExampleGroup>
            <ExampleGroup>
                <Button loading={isSaving} onClick={onClickSaveButton}>
                    Save
                </Button>
            </ExampleGroup>
        </>
    );
}

const meta = {
    ...ORDERS_META,
    title: 'Atoms/Table/Selectable',
    component: Table<Order>,
} satisfies Meta<typeof Table<Order>>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Selectable: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Tick a row to select it, or the checkbox in the header to select every row shown. The header&apos;s
                checkbox shows a dash while only some rows are ticked. The table only reports the change through
                onSelect and onSelectAll; this story keeps the selection. The table names each checkbox for screen
                readers: &quot;Select&quot; plus the row&apos;s name. Here rowName is &quot;Order&quot;, so the first
                one is &quot;Select #1042&quot;. See the Row Name story under Table for how to choose the row&apos;s
                name. After each change, a screen reader also reads out how many orders are selected: &quot;2
                selected&quot;.
            </StoryExplanation>
            <SelectableOrders initialSelectedItems={[1]} />
        </>
    ),
};

export const SelectableWithSelectedCountLabel: Story = {
    render: () => (
        <>
            <StoryExplanation>
                selectedCountLabel replaces the hidden &quot;2 selected&quot; a screen reader reads out when the
                selection changes. It&apos;s a callback here. Turn on a screen reader and tick a second order: it reads
                out &quot;2 orders selected&quot;.
            </StoryExplanation>
            <SelectableOrders
                initialSelectedItems={[1]}
                selectedCountLabel={({ selectedCount }) => `${selectedCount} orders selected`}
            />
        </>
    ),
};

export const SelectableWithoutSelectedCount: Story = {
    render: () => (
        <>
            <StoryExplanation>
                With announceSelectedCount set to false, a screen reader only reads out the checkbox when you tick an
                order, not how many are selected. Use it when the page announces the count itself, e.g. in a toolbar, or
                it&apos;s read out twice.
            </StoryExplanation>
            <SelectableOrders initialSelectedItems={[1]} announceSelectedCount={false} />
        </>
    ),
};

export const SelectableWithSelectAllAtBottom: Story = {
    render: () => (
        <>
            <StoryExplanation>
                With selectAllPosition set to &quot;bottom&quot;, the checkbox that selects every row is below the
                table, with a visible label. The header has none.
            </StoryExplanation>
            <SelectableOrders initialSelectedItems={[1]} selectAllPosition="bottom" />
        </>
    ),
};

export const SelectableWithSelectAllAtTopAndBottom: Story = {
    render: () => (
        <>
            <StoryExplanation>
                With selectAllPosition set to &quot;both&quot;, there&apos;s a checkbox in the header and one below the
                table. Tick one of them: the other one follows. selectAllLabel is a callback here, so only the one at
                the bottom shows how many orders are selected.
            </StoryExplanation>
            <SelectableOrders
                initialSelectedItems={[1]}
                selectAllPosition="both"
                selectAllLabel={({ position, selectedCount }) =>
                    position === 'bottom' ? `Select all (${selectedCount} selected)` : 'Select all'
                }
            />
        </>
    ),
};

export const SelectableWithoutSelectAll: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Without onSelectAll, the header has no checkbox: rows are only selected one by one.
            </StoryExplanation>
            <SelectableOrders initialSelectedItems={[1]} hasSelectAll={false} />
        </>
    ),
};

export const SelectableWithDisabledRows: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Order #1043 is in disabledItems, so it can&apos;t be selected. The header&apos;s checkbox skips it and
                only looks at the enabled orders, #1042 and #1044: empty when neither is selected, a dash when one is,
                and a tick when both are.
            </StoryExplanation>
            <SelectableOrders initialSelectedItems={[]} disabledItems={[2]} />
        </>
    ),
};

export const SelectableWithAllRowsDisabled: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Every order is in disabledItems, so none can be selected or deselected. The header has no checkbox,
                because there&apos;s nothing for it to select. Order #1042 was already selected and stays that way.
            </StoryExplanation>
            <SelectableOrders initialSelectedItems={[1]} disabledItems={[1, 2, 3]} />
        </>
    ),
};

export const SelectableDisabledWhileSaving: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Click Save: the story turns disabled on for two seconds, which greys out every checkbox without changing
                its state. The header&apos;s checkbox has a tick, because both enabled orders, #1042 and #1044, are
                selected. Order #1043 doesn&apos;t count, because it&apos;s in disabledItems. The tick stays while
                saving: disabled only locks the checkboxes, it doesn&apos;t change which orders count.
            </StoryExplanation>
            <SavingOrders />
        </>
    ),
};
