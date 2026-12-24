import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { InvalidField } from '@/.storybook/components/invalid-field/InvalidField';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { PSEUDO_STATE_PARAMETERS } from '@/.storybook/consts/pseudo-state-parameters';
import { withFormControlWrapper } from '@/.storybook/decorators/with-form-control-wrapper';
import { PhoneInput } from './PhoneInput';

const meta = {
    title: 'Atoms/PhoneInput',
    component: PhoneInput,
    args: {
        'aria-label': 'Phone number',
        placeholder: '(555) 123-4567',
    },
} satisfies Meta<typeof PhoneInput>;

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
                <PhoneInput aria-label="Phone number" placeholder="(555) 123-4567" />
            </LabeledExample>
            <LabeledExample label="focus" formControl>
                <PhoneInput aria-label="Phone number" placeholder="(555) 123-4567" data-state="focus" />
            </LabeledExample>
            <LabeledExample label="filled" formControl>
                <PhoneInput aria-label="Phone number" defaultValue="(555) 987-6543" />
            </LabeledExample>
            <LabeledExample label="disabled" formControl>
                <PhoneInput aria-label="Phone number" defaultValue="(555) 987-6543" disabled />
            </LabeledExample>
            <LabeledExample label="read-only" formControl>
                <PhoneInput aria-label="Phone number" defaultValue="(555) 987-6543" readOnly />
            </LabeledExample>
            <LabeledExample label="invalid" formControl>
                <InvalidField>
                    <PhoneInput aria-label="Phone number" defaultValue="(555) 987-6543" />
                </InvalidField>
            </LabeledExample>
        </ExampleGroup>
    ),
};
