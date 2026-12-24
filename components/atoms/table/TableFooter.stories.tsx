import type { Meta, StoryObj } from '@storybook/nextjs';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { ORDERS_META, type Order } from './story-examples/orders';
import { Table } from './Table';

const meta = {
    ...ORDERS_META,
    title: 'Atoms/Table/Footer',
    component: Table<Order>,
} satisfies Meta<typeof Table<Order>>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Footer: Story = {
    args: {
        footer: {
            rows: [
                {
                    cells: [
                        {
                            renderer: 'All orders',
                            cellAttributes: ({ columnCount }) => ({ colSpan: columnCount - 1 }),
                        },
                        { renderer: '€256.45' },
                    ],
                },
            ],
        },
    },
    render: args => (
        <>
            <StoryExplanation>
                You build the footer by hand: footer.rows is a list of rows, and each row has a list of cells. A cell
                shows its renderer, and its cellAttributes go on the td, e.g. a colSpan or a className. Both can also be
                a function that receives the columnCount. Here, the first cell uses it to span every column but the
                last. The columnCount includes the columns the table adds itself, like the one with checkboxes.
            </StoryExplanation>
            <Table {...args} />
        </>
    ),
};

export const FooterWithSeveralRows: Story = {
    args: {
        footer: {
            rows: [
                { cells: [{ renderer: 'Excluding VAT', cellAttributes: { colSpan: 4 } }, { renderer: '€211.94' }] },
                { cells: [{ renderer: '21% VAT', cellAttributes: { colSpan: 4 } }, { renderer: '€44.51' }] },
                { cells: [{ renderer: 'All orders', cellAttributes: { colSpan: 4 } }, { renderer: '€256.45' }] },
            ],
        },
    },
};
