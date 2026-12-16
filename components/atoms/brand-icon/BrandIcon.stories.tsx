import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { BrandIcon } from './BrandIcon';

const meta = {
    title: 'Atoms/BrandIcon',
    component: BrandIcon,
    args: {
        brand: 'instagram',
    },
} satisfies Meta<typeof BrandIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Brands: Story = {
    render: () => (
        <ExampleGroup>
            <LabeledExample label="instagram">
                <BrandIcon brand="instagram" />
            </LabeledExample>
            <LabeledExample label="tiktok">
                <BrandIcon brand="tiktok" />
            </LabeledExample>
            <LabeledExample label="facebook">
                <BrandIcon brand="facebook" />
            </LabeledExample>
            <LabeledExample label="whatsApp">
                <BrandIcon brand="whatsApp" />
            </LabeledExample>
        </ExampleGroup>
    ),
};
