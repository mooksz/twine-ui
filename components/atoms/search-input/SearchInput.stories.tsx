import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { InvalidField } from '@/.storybook/components/invalid-field/InvalidField';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { PSEUDO_STATE_PARAMETERS } from '@/.storybook/consts/pseudo-state-parameters';
import { withFormControlWrapper } from '@/.storybook/decorators/with-form-control-wrapper';
import { SearchInput } from './SearchInput';

const meta = {
    title: 'Atoms/SearchInput',
    component: SearchInput,
    args: {
        'aria-label': 'Search products',
        placeholder: 'Search products',
    },
} satisfies Meta<typeof SearchInput>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
    decorators: [withFormControlWrapper],
};

export const States: Story = {
    parameters: PSEUDO_STATE_PARAMETERS,
    render: () => (
        <ExampleGroup>
            <LabeledExample label="default (placeholder)" formControl>
                <SearchInput aria-label="Search products" placeholder="Search products" />
            </LabeledExample>
            <LabeledExample label="focus" formControl>
                <SearchInput aria-label="Search products" placeholder="Search products" data-state="focus" />
            </LabeledExample>
            <LabeledExample label="filled" formControl>
                <SearchInput aria-label="Search products" defaultValue="running shoes" />
            </LabeledExample>
            <LabeledExample label="disabled" formControl>
                <SearchInput aria-label="Search products" defaultValue="running shoes" disabled />
            </LabeledExample>
            <LabeledExample label="read-only" formControl>
                <SearchInput aria-label="Search products" defaultValue="running shoes" readOnly />
            </LabeledExample>
            <LabeledExample label="invalid" formControl>
                <InvalidField>
                    <SearchInput aria-label="Search products" defaultValue="running shoes" />
                </InvalidField>
            </LabeledExample>
        </ExampleGroup>
    ),
};
