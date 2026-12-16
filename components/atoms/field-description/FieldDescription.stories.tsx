import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { withFormControlWrapper } from '@/.storybook/decorators/with-form-control-wrapper';
import { FieldDescription } from './FieldDescription';

const meta = {
    title: 'Atoms/FieldDescription',
    component: FieldDescription,
    args: {
        children: 'We only use this for your confirmation.',
    },
} satisfies Meta<typeof FieldDescription>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
    decorators: [withFormControlWrapper],
};

export const Small: Story = {
    decorators: [withFormControlWrapper],
    args: {
        small: true,
    },
};

export const Alignments: Story = {
    render: () => (
        <ExampleGroup>
            <LabeledExample label="start" formControl>
                <FieldDescription small align="start">
                    We only use this for your confirmation.
                </FieldDescription>
            </LabeledExample>
            <LabeledExample label="center" formControl>
                <FieldDescription small align="center">
                    We only use this for your confirmation.
                </FieldDescription>
            </LabeledExample>
            <LabeledExample label="end" formControl>
                <FieldDescription small align="end">
                    74/500
                </FieldDescription>
            </LabeledExample>
        </ExampleGroup>
    ),
};
