import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { PSEUDO_STATE_PARAMETERS } from '@/.storybook/consts/pseudo-state-parameters';
import { Checkbox } from './Checkbox';
import { Link } from '../link/Link';

const LABEL = 'I accept the terms';

const meta = {
    title: 'Atoms/Checkbox',
    component: Checkbox,
    args: {
        label: LABEL,
    },
} satisfies Meta<typeof Checkbox>;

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
                A checkbox with its own field around it, like a FormField: it shows its own error, so it&apos;s never
                placed in a FormField.
            </StoryExplanation>
            <ExampleGroup>
                <LabeledExample label="unchecked">
                    <Checkbox label={LABEL} />
                </LabeledExample>
                <LabeledExample label="checked">
                    <Checkbox label={LABEL} defaultChecked />
                </LabeledExample>
                <LabeledExample label="indeterminate">
                    <Checkbox label={LABEL} indeterminate />
                </LabeledExample>
                <LabeledExample label="hover">
                    <Checkbox label={LABEL} data-state="hover" />
                </LabeledExample>
                <LabeledExample label="focus">
                    <Checkbox label={LABEL} data-state="focus" />
                </LabeledExample>
                <LabeledExample label="invalid">
                    <Checkbox label={LABEL} invalid />
                </LabeledExample>
                <LabeledExample label="with error">
                    <Checkbox label={LABEL} error="Accept the terms to continue." />
                </LabeledExample>
            </ExampleGroup>
            <ExampleGroup>
                <LabeledExample label="disabled">
                    <Checkbox label={LABEL} disabled />
                </LabeledExample>
                <LabeledExample label="disabled checked">
                    <Checkbox label={LABEL} defaultChecked disabled />
                </LabeledExample>
                <LabeledExample label="disabled indeterminate">
                    <Checkbox label={LABEL} indeterminate disabled />
                </LabeledExample>
                <LabeledExample label="read-only">
                    <Checkbox label={LABEL} readOnly />
                </LabeledExample>
                <LabeledExample label="read-only checked">
                    <Checkbox label={LABEL} defaultChecked readOnly />
                </LabeledExample>
                <LabeledExample label="read-only indeterminate">
                    <Checkbox label={LABEL} indeterminate readOnly />
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};

export const WithLink: Story = {
    argTypes: {
        label: { control: false },
    },
    args: {
        label: (
            <>
                I accept the{' '}
                <Link href="/" variant="inline-link">
                    terms
                </Link>
            </>
        ),
    },
};
