import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { InvalidField } from '@/.storybook/components/invalid-field/InvalidField';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { PSEUDO_STATE_PARAMETERS } from '@/.storybook/consts/pseudo-state-parameters';
import { withFormControlWrapper } from '@/.storybook/decorators/with-form-control-wrapper';
import { EmailInput } from './EmailInput';

const meta = {
    title: 'Atoms/EmailInput',
    component: EmailInput,
    args: {
        placeholder: 'name@example.com',
    },
} satisfies Meta<typeof EmailInput>;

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
                <EmailInput placeholder="name@example.com" />
            </LabeledExample>
            <LabeledExample label="focus" formControl>
                <EmailInput placeholder="name@example.com" data-state="focus" />
            </LabeledExample>
            <LabeledExample label="filled" formControl>
                <EmailInput defaultValue="john@example.com" />
            </LabeledExample>
            <LabeledExample label="disabled" formControl>
                <EmailInput defaultValue="john@example.com" disabled />
            </LabeledExample>
            <LabeledExample label="read-only" formControl>
                <EmailInput defaultValue="john@example.com" readOnly />
            </LabeledExample>
            <LabeledExample label="invalid" formControl>
                <InvalidField>
                    <EmailInput defaultValue="john@example" />
                </InvalidField>
            </LabeledExample>
        </ExampleGroup>
    ),
};
