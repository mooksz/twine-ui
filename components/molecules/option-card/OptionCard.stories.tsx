import { RadioGroup } from '@base-ui/react/radio-group';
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

const GIFT_WRAP = {
    image: {
        src: 'https://images.pexels.com/photos/1303080/pexels-photo-1303080.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    },
    label: 'Gift wrap',
    price: '€5',
};

type RadioCardProps = {
    isChosen?: boolean;
    readOnly?: boolean;
    disabled?: boolean;
    'data-state'?: 'hover' | 'focus';
};

function RadioCard(props: Readonly<RadioCardProps>) {
    const { isChosen, readOnly, ...rest } = props;

    return (
        <RadioGroup
            aria-label="Wrapping"
            defaultValue={isChosen ? 'gift-wrap' : undefined}
            readOnly={readOnly}
            data-story-helper="unwrap"
        >
            <OptionCard type="radio" value="gift-wrap" {...GIFT_WRAP} {...rest} />
        </RadioGroup>
    );
}

const meta = {
    title: 'Molecules/OptionCard',
    component: OptionCard,
    args: GIFT_WRAP,
    argTypes: {
        image: { control: false },
        // A radio only works inside a group, see RadioStates.
        type: { control: false },
    },
} satisfies Meta<typeof OptionCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
    decorators: [withFormControlWrapper, withField],
};

// The hover styles are on the card and its label, not on the control that has the `data-state`.
const CARD_PSEUDO_STATE_PARAMETERS = {
    pseudo: {
        ...PSEUDO_STATE_PARAMETERS.pseudo,
        hover: `.${css['option-card']}:has([data-state="hover"]), .${css.box}:has([data-state="hover"])`,
    },
};

export const CheckboxStates: Story = {
    parameters: CARD_PSEUDO_STATE_PARAMETERS,
    decorators: [withField],
    render: () => (
        <>
            <StoryExplanation>
                The card has no field of its own: it takes its invalid and disabled state from the field around it, so
                it&apos;s always rendered inside one, usually an OptionCardGroup. With labelSrOnly the label is hidden
                on screen, but screen readers still read it as the card&apos;s name.
            </StoryExplanation>
            <ExampleGroup>
                <LabeledExample label="unchecked" formControl>
                    <OptionCard {...GIFT_WRAP} />
                </LabeledExample>
                <LabeledExample label="checked" formControl>
                    <OptionCard {...GIFT_WRAP} defaultChecked />
                </LabeledExample>
                <LabeledExample label="hover" formControl>
                    <OptionCard {...GIFT_WRAP} data-state="hover" />
                </LabeledExample>
                <LabeledExample label="focus" formControl>
                    <OptionCard {...GIFT_WRAP} data-state="focus" />
                </LabeledExample>
                <LabeledExample label="disabled" formControl>
                    <OptionCard {...GIFT_WRAP} disabled />
                </LabeledExample>
                <LabeledExample label="disabled checked" formControl>
                    <OptionCard {...GIFT_WRAP} defaultChecked disabled />
                </LabeledExample>
                <LabeledExample label="read-only" formControl>
                    <OptionCard {...GIFT_WRAP} readOnly />
                </LabeledExample>
                <LabeledExample label="read-only checked" formControl>
                    <OptionCard {...GIFT_WRAP} defaultChecked readOnly />
                </LabeledExample>
                <LabeledExample label="invalid" formControl>
                    <InvalidField>
                        <OptionCard {...GIFT_WRAP} />
                    </InvalidField>
                </LabeledExample>
                <LabeledExample label="without price" formControl>
                    <OptionCard {...GIFT_WRAP} price={undefined} />
                </LabeledExample>
                <LabeledExample label="label hidden" formControl>
                    <OptionCard {...GIFT_WRAP} labelSrOnly />
                </LabeledExample>
                <LabeledExample label="label hidden, without price" formControl>
                    <OptionCard {...GIFT_WRAP} labelSrOnly price={undefined} />
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};

export const RadioStates: Story = {
    parameters: CARD_PSEUDO_STATE_PARAMETERS,
    decorators: [withField],
    render: () => (
        <>
            <StoryExplanation>
                With type=&quot;radio&quot; the card is a radio, for a group in which only one card can be chosen. It
                always sits in a radio group, usually an OptionCardGroup with the same type. The group decides which
                card is chosen and whether they&apos;re read-only.
            </StoryExplanation>
            <ExampleGroup>
                <LabeledExample label="unchecked" formControl>
                    <RadioCard />
                </LabeledExample>
                <LabeledExample label="checked" formControl>
                    <RadioCard isChosen />
                </LabeledExample>
                <LabeledExample label="hover" formControl>
                    <RadioCard data-state="hover" />
                </LabeledExample>
                <LabeledExample label="focus" formControl>
                    <RadioCard data-state="focus" />
                </LabeledExample>
                <LabeledExample label="disabled" formControl>
                    <RadioCard disabled />
                </LabeledExample>
                <LabeledExample label="disabled checked" formControl>
                    <RadioCard isChosen disabled />
                </LabeledExample>
                <LabeledExample label="read-only" formControl>
                    <RadioCard readOnly />
                </LabeledExample>
                <LabeledExample label="read-only checked" formControl>
                    <RadioCard isChosen readOnly />
                </LabeledExample>
                <LabeledExample label="invalid" formControl>
                    <InvalidField>
                        <RadioCard />
                    </InvalidField>
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};
