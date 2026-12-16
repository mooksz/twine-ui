import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { InvalidField } from '@/.storybook/components/invalid-field/InvalidField';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { PSEUDO_STATE_PARAMETERS } from '@/.storybook/consts/pseudo-state-parameters';
import { withField } from '@/.storybook/decorators/with-field';
import { CheckboxItem } from './CheckboxItem';

const LABEL = 'Gift wrap';

const meta = {
    title: 'Internals/CheckboxItem',
    component: CheckboxItem,
    args: {
        label: LABEL,
    },
    decorators: [withField],
} satisfies Meta<typeof CheckboxItem>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const States: Story = {
    parameters: PSEUDO_STATE_PARAMETERS,
    render: () => (
        <>
            <StoryExplanation>
                The checkbox item has no field of its own: it takes its invalid and disabled state from the field around
                it, so it&apos;s always rendered inside one.
            </StoryExplanation>
            <ExampleGroup>
                <LabeledExample label="unchecked">
                    <CheckboxItem label={LABEL} />
                </LabeledExample>
                <LabeledExample label="checked">
                    <CheckboxItem label={LABEL} defaultChecked />
                </LabeledExample>
                <LabeledExample label="hover">
                    <CheckboxItem label={LABEL} data-state="hover" />
                </LabeledExample>
                <LabeledExample label="focus">
                    <CheckboxItem label={LABEL} data-state="focus" />
                </LabeledExample>
                <LabeledExample label="disabled">
                    <CheckboxItem label={LABEL} disabled />
                </LabeledExample>
                <LabeledExample label="disabled checked">
                    <CheckboxItem label={LABEL} defaultChecked disabled />
                </LabeledExample>
                <LabeledExample label="read-only">
                    <CheckboxItem label={LABEL} readOnly />
                </LabeledExample>
                <LabeledExample label="read-only checked">
                    <CheckboxItem label={LABEL} defaultChecked readOnly />
                </LabeledExample>
                <LabeledExample label="invalid">
                    <InvalidField>
                        <CheckboxItem label={LABEL} />
                    </InvalidField>
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};
