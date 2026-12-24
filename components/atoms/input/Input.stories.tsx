import type { Meta, StoryObj } from '@storybook/nextjs';
import { Mail, Search } from 'lucide-react';
import type { ReactElement } from 'react';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { InvalidField } from '@/.storybook/components/invalid-field/InvalidField';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { PSEUDO_STATE_PARAMETERS } from '@/.storybook/consts/pseudo-state-parameters';
import { withFormControlWrapper } from '@/.storybook/decorators/with-form-control-wrapper';
import { Input } from './Input';

const meta = {
    title: 'Atoms/Input',
    component: Input,
    args: {
        'aria-label': 'Email address',
        placeholder: 'First and last name',
    },
} satisfies Meta<typeof Input>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
    decorators: [withFormControlWrapper],
};

type InputStatesProps = {
    icon?: ReactElement;
};

function InputStates(props: Readonly<InputStatesProps>) {
    const { icon } = props;

    return (
        <>
            <LabeledExample label="default (placeholder)" formControl>
                <Input aria-label="Email address" placeholder="name@example.com" icon={icon} />
            </LabeledExample>
            <LabeledExample label="focus" formControl>
                <Input aria-label="Email address" placeholder="name@example.com" icon={icon} data-state="focus" />
            </LabeledExample>
            <LabeledExample label="filled" formControl>
                <Input aria-label="Email address" defaultValue="john@example.com" icon={icon} />
            </LabeledExample>
            <LabeledExample label="disabled" formControl>
                <Input aria-label="Email address" defaultValue="john@example.com" icon={icon} disabled />
            </LabeledExample>
            <LabeledExample label="read-only" formControl>
                <Input aria-label="Email address" defaultValue="john@example.com" icon={icon} readOnly />
            </LabeledExample>
            <LabeledExample label="invalid" formControl>
                <InvalidField>
                    <Input aria-label="Email address" defaultValue="john@example" icon={icon} />
                </InvalidField>
            </LabeledExample>
        </>
    );
}

export const States: Story = {
    parameters: PSEUDO_STATE_PARAMETERS,
    render: () => (
        <>
            <ExampleGroup title="without icon">
                <InputStates />
            </ExampleGroup>
            <ExampleGroup title="with icon">
                <InputStates icon={<Mail />} />
            </ExampleGroup>
        </>
    ),
};

export const IconPositions: Story = {
    render: () => (
        <ExampleGroup>
            <LabeledExample label="icon at the start" formControl>
                <Input aria-label="Search" placeholder="Search" icon={<Search />} />
            </LabeledExample>
            <LabeledExample label="icon at the end" formControl>
                <Input aria-label="Email address" placeholder="name@example.com" icon={<Mail />} alignIcon="end" />
            </LabeledExample>
        </ExampleGroup>
    ),
};
