import type { Meta, StoryObj } from '@storybook/nextjs';
import { Field } from '@base-ui/react/field';
import { Fieldset } from '@base-ui/react/fieldset';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Label } from './Label';

const meta = {
    title: 'Atoms/Label',
    component: Label,
    args: {
        children: 'Email address',
        required: true,
    },
} satisfies Meta<typeof Label>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const States: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Label is a field&apos;s label, or with asFieldsetLabel a fieldset&apos;s: a div that Base UI&apos;s
                Fieldset.Legend links to its fieldset, not a native legend. CheckboxGroup and RadioGroup use it for
                their legend. Label has no disabled prop of its own: in a disabled Field or Fieldset, it dims.
            </StoryExplanation>
            <ExampleGroup title="label">
                <LabeledExample label="default">
                    <Field.Root>
                        <Field.Label render={<Label required>Email address</Label>} />
                    </Field.Root>
                </LabeledExample>
                <LabeledExample label="disabled">
                    {/* Dims through the data-disabled that Base UI's Field.Label sets in a disabled Field. */}
                    <Field.Root disabled>
                        <Field.Label render={<Label required>Email address</Label>} />
                    </Field.Root>
                </LabeledExample>
            </ExampleGroup>
            <ExampleGroup title="fieldset label">
                <LabeledExample label="default">
                    <Fieldset.Root>
                        <Fieldset.Legend
                            render={
                                <Label asFieldsetLabel required>
                                    Extras
                                </Label>
                            }
                        />
                    </Fieldset.Root>
                </LabeledExample>
                <LabeledExample label="disabled">
                    {/* Dims through the data-disabled that Base UI's Fieldset.Legend sets in a disabled Fieldset. */}
                    <Fieldset.Root disabled>
                        <Fieldset.Legend
                            render={
                                <Label asFieldsetLabel required>
                                    Extras
                                </Label>
                            }
                        />
                    </Fieldset.Root>
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};

export const Optional: Story = {
    render: () => (
        <>
            <StoryExplanation>
                Without required, Label ends with the optional marker, in the label&apos;s colour and size but in the
                regular weight. hideOptionalMarker leaves the marker out, for a label that isn&apos;t a form question,
                like a search field&apos;s.
            </StoryExplanation>
            <ExampleGroup title="label">
                <LabeledExample label="required">
                    <Label required>Email address</Label>
                </LabeledExample>
                <LabeledExample label="optional">
                    <Label>Phone number</Label>
                </LabeledExample>
                <LabeledExample label="optional, hideOptionalMarker">
                    <Label hideOptionalMarker>Search</Label>
                </LabeledExample>
            </ExampleGroup>
            <ExampleGroup title="fieldset label">
                <LabeledExample label="required">
                    <Label asFieldsetLabel required>
                        Extras
                    </Label>
                </LabeledExample>
                <LabeledExample label="optional">
                    <Label asFieldsetLabel>Extras</Label>
                </LabeledExample>
                <LabeledExample label="optional, hideOptionalMarker">
                    <Label asFieldsetLabel hideOptionalMarker>
                        Extras
                    </Label>
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};
