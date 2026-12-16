import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { InvalidField } from '@/.storybook/components/invalid-field/InvalidField';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { PSEUDO_STATE_PARAMETERS } from '@/.storybook/consts/pseudo-state-parameters';
import { withField } from '@/.storybook/decorators/with-field';
import { withFormControlWrapper } from '@/.storybook/decorators/with-form-control-wrapper';
import { OptionCard } from './OptionCard';
import css from './OptionCard.module.scss';

const meta = {
    title: 'Molecules/OptionCard',
    component: OptionCard,
    args: {
        image: {
            src: 'https://images.pexels.com/photos/1303080/pexels-photo-1303080.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        },
        label: 'Gift wrap',
        price: '€5',
    },
    argTypes: {
        image: { control: false },
    },
} satisfies Meta<typeof OptionCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
    decorators: [withFormControlWrapper, withField],
};

export const States: Story = {
    parameters: {
        pseudo: {
            ...PSEUDO_STATE_PARAMETERS.pseudo,
            hover: `.${css['option-card']}:has([data-state="hover"]), .${css.box}:has([data-state="hover"])`,
        },
    },
    decorators: [withField],
    render: args => (
        <>
            <StoryExplanation>
                The card has no field of its own: it takes its invalid and disabled state from the field around it, so
                it&apos;s always rendered inside one, usually an OptionCardGroup. With labelSrOnly the label is hidden
                on screen, but screen readers still read it as the card&apos;s name.
            </StoryExplanation>
            <ExampleGroup>
                <LabeledExample label="unchecked" formControl>
                    <OptionCard {...args} />
                </LabeledExample>
                <LabeledExample label="checked" formControl>
                    <OptionCard {...args} defaultChecked />
                </LabeledExample>
                <LabeledExample label="hover" formControl>
                    <OptionCard {...args} data-state="hover" />
                </LabeledExample>
                <LabeledExample label="focus" formControl>
                    <OptionCard {...args} data-state="focus" />
                </LabeledExample>
                <LabeledExample label="disabled" formControl>
                    <OptionCard {...args} disabled />
                </LabeledExample>
                <LabeledExample label="disabled checked" formControl>
                    <OptionCard {...args} defaultChecked disabled />
                </LabeledExample>
                <LabeledExample label="read-only" formControl>
                    <OptionCard {...args} readOnly />
                </LabeledExample>
                <LabeledExample label="read-only checked" formControl>
                    <OptionCard {...args} defaultChecked readOnly />
                </LabeledExample>
                <LabeledExample label="invalid" formControl>
                    <InvalidField>
                        <OptionCard {...args} />
                    </InvalidField>
                </LabeledExample>
                <LabeledExample label="without price" formControl>
                    <OptionCard {...args} price={undefined} />
                </LabeledExample>
                <LabeledExample label="label hidden" formControl>
                    <OptionCard {...args} labelSrOnly />
                </LabeledExample>
                <LabeledExample label="label hidden, without price" formControl>
                    <OptionCard {...args} labelSrOnly price={undefined} />
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};
