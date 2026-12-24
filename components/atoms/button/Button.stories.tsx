import type { Meta, StoryObj } from '@storybook/nextjs';
import type { ReactNode } from 'react';
import { ArrowRight, Phone, Trash2 } from 'lucide-react';
import type { ButtonVariant } from '@/types/button';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { InteractionStateExamples } from '@/.storybook/components/interaction-state-examples/InteractionStateExamples';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { ICON_ONLY_VARIANTS } from '@/.storybook/consts/icon-only-variants';
import { PSEUDO_STATE_PARAMETERS } from '@/.storybook/consts/pseudo-state-parameters';
import { FieldDescription } from '../field-description/FieldDescription';
import { Button } from './Button';

const meta = {
    title: 'Atoms/Button',
    component: Button,
    args: {
        variant: 'primary',
        children: 'Save',
    },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

type VariantStatesProps = {
    variant: ButtonVariant;
    text: string;
    iconText: string;
    icon: ReactNode;
};

function VariantStates(props: Readonly<VariantStatesProps>) {
    const { variant, text, iconText, icon } = props;

    const groups = [
        { title: 'without icon', buttonText: text, buttonIcon: undefined },
        { title: 'with icon', buttonText: iconText, buttonIcon: icon },
    ];

    return groups.map(({ title, buttonText, buttonIcon }) => (
        <ExampleGroup key={title} title={title}>
            <InteractionStateExamples
                renderExample={state => (
                    <Button variant={variant} icon={buttonIcon} data-state={state} disabled={state === 'disabled'}>
                        {buttonText}
                    </Button>
                )}
            />
        </ExampleGroup>
    ));
}

export const Primary: Story = {
    parameters: PSEUDO_STATE_PARAMETERS,
    render: () => <VariantStates variant="primary" text="Save" iconText="Continue" icon={<ArrowRight />} />,
};

export const Secondary: Story = {
    parameters: PSEUDO_STATE_PARAMETERS,
    render: () => <VariantStates variant="secondary" text="Cancel" iconText="More info" icon={<ArrowRight />} />,
};

export const Tertiary: Story = {
    parameters: PSEUDO_STATE_PARAMETERS,
    render: () => <VariantStates variant="tertiary" text="Skip" iconText="Next" icon={<ArrowRight />} />,
};

export const Link: Story = {
    parameters: PSEUDO_STATE_PARAMETERS,
    render: () => <VariantStates variant="link" text="View all" iconText="Load more" icon={<ArrowRight />} />,
};

export const Destructive: Story = {
    parameters: PSEUDO_STATE_PARAMETERS,
    render: () => <VariantStates variant="destructive" text="Delete" iconText="Delete" icon={<Trash2 />} />,
};

export const IconOnly: Story = {
    parameters: PSEUDO_STATE_PARAMETERS,
    render: () => (
        <>
            {ICON_ONLY_VARIANTS.map(variant => (
                <ExampleGroup key={variant} title={variant}>
                    <InteractionStateExamples
                        renderExample={state => (
                            <Button
                                variant={variant}
                                iconOnly
                                icon={<Phone />}
                                aria-label="Call us"
                                data-state={state}
                                disabled={state === 'disabled'}
                            />
                        )}
                    />
                </ExampleGroup>
            ))}
            <ExampleGroup title="loading">
                {ICON_ONLY_VARIANTS.map(variant => (
                    <LabeledExample key={variant} label={variant}>
                        <Button variant={variant} iconOnly icon={<Phone />} aria-label="Call us" loading />
                    </LabeledExample>
                ))}
            </ExampleGroup>
        </>
    ),
};

export const InlineLink: Story = {
    parameters: PSEUDO_STATE_PARAMETERS,
    render: () => (
        <>
            <StoryExplanation>
                For an action in running text: the button looks like an inline link, taking the text&apos;s size and
                weight, and only changes its color and underline.
            </StoryExplanation>
            <ExampleGroup layout="stacked">
                <InteractionStateExamples
                    renderExample={state => (
                        <p>
                            Didn&apos;t get a code?{' '}
                            <Button variant="inline-link" data-state={state} disabled={state === 'disabled'}>
                                Resend the code
                            </Button>
                            .
                        </p>
                    )}
                />
            </ExampleGroup>

            <ExampleGroup title="in small text">
                <FieldDescription>
                    Didn&apos;t get a code? <Button variant="inline-link">Resend the code</Button>.
                </FieldDescription>
            </ExampleGroup>
        </>
    ),
};

export const Unstyled: Story = {
    parameters: PSEUDO_STATE_PARAMETERS,
    render: () => (
        <>
            <StoryExplanation>
                This variant has the button&apos;s behaviour, like disabled and loading, but none of its look: no
                padding, colors, border or font. Only the focus ring and the cursor are still there: a keyboard user
                always sees where they are, and a disabled or loading button shows that it can&apos;t be clicked. The
                place that uses it adds its look, like the sort buttons in the Table&apos;s header. If you don&apos;t
                want the ring, remove it there yourself.
            </StoryExplanation>
            <ExampleGroup>
                <Button variant="unstyled">Sort</Button>
                <Button variant="unstyled" data-state="focus">
                    Sort (focus)
                </Button>
                <Button variant="unstyled" disabled>
                    Sort (disabled)
                </Button>
                <Button variant="unstyled" loading>
                    Sort (loading)
                </Button>
            </ExampleGroup>
        </>
    ),
};

export const Loading: Story = {
    render: args => (
        <>
            <StoryExplanation>
                While loading, a spinner shows in the icon slot, in place of any icon. The button stays focusable, so a
                keyboard user doesn&apos;t lose their place, but pressing it does nothing.
            </StoryExplanation>
            <Button {...args} />
        </>
    ),
    args: {
        loading: true,
        children: 'Send',
    },
};
