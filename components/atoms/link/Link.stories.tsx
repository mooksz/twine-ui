import type { Meta, StoryObj } from '@storybook/nextjs';
import type { ReactNode } from 'react';
import { ArrowRight, Globe, Phone, Trash2 } from 'lucide-react';
import type { ButtonVariant } from '@/types/button';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { InteractionStateExamples } from '@/.storybook/components/interaction-state-examples/InteractionStateExamples';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { ICON_ONLY_VARIANTS } from '@/.storybook/consts/icon-only-variants';
import { PSEUDO_STATE_PARAMETERS } from '@/.storybook/consts/pseudo-state-parameters';
import { FieldDescription } from '../field-description/FieldDescription';
import { Link } from './Link';

const meta = {
    title: 'Atoms/Link',
    component: Link,
    args: {
        href: '/',
        variant: 'link',
        children: 'View all',
    },
} satisfies Meta<typeof Link>;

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

    return (
        <>
            <ExampleGroup title="without icon">
                <InteractionStateExamples
                    renderExample={state => (
                        <Link href="/" variant={variant} data-state={state} disabled={state === 'disabled'}>
                            {text}
                        </Link>
                    )}
                />
            </ExampleGroup>

            <ExampleGroup title="with icon">
                <InteractionStateExamples
                    renderExample={state => (
                        <Link href="/" variant={variant} icon={icon} data-state={state} disabled={state === 'disabled'}>
                            {iconText}
                        </Link>
                    )}
                />
            </ExampleGroup>
        </>
    );
}

export const Primary: Story = {
    parameters: PSEUDO_STATE_PARAMETERS,
    render: () => <VariantStates variant="primary" text="View offers" iconText="Continue" icon={<ArrowRight />} />,
};

export const Secondary: Story = {
    parameters: PSEUDO_STATE_PARAMETERS,
    render: () => <VariantStates variant="secondary" text="Contact us" iconText="More info" icon={<ArrowRight />} />,
};

export const Tertiary: Story = {
    parameters: PSEUDO_STATE_PARAMETERS,
    render: () => <VariantStates variant="tertiary" text="Read more" iconText="Next" icon={<ArrowRight />} />,
};

export const LinkVariant: Story = {
    name: 'Link',
    parameters: PSEUDO_STATE_PARAMETERS,
    render: () => <VariantStates variant="link" text="View all" iconText="Next page" icon={<ArrowRight />} />,
};

export const Destructive: Story = {
    parameters: PSEUDO_STATE_PARAMETERS,
    render: () => (
        <VariantStates variant="destructive" text="Delete account" iconText="Delete account" icon={<Trash2 />} />
    ),
};

export const IconOnly: Story = {
    parameters: PSEUDO_STATE_PARAMETERS,
    render: () => (
        <>
            {ICON_ONLY_VARIANTS.map(variant => (
                <ExampleGroup key={variant} title={variant}>
                    <InteractionStateExamples
                        renderExample={state => (
                            <Link
                                href="/"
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
        </>
    ),
};

export const InlineLink: Story = {
    parameters: PSEUDO_STATE_PARAMETERS,
    render: () => (
        <>
            <StoryExplanation>
                In running text, a link takes the text&apos;s size and weight, and only changes its color and underline.
            </StoryExplanation>
            <ExampleGroup layout="stacked">
                <InteractionStateExamples
                    renderExample={state => (
                        <p>
                            Read the{' '}
                            <Link href="/" variant="inline-link" data-state={state} disabled={state === 'disabled'}>
                                frequently asked questions
                            </Link>{' '}
                            before you continue.
                        </p>
                    )}
                />
            </ExampleGroup>

            <ExampleGroup title="in small text">
                <FieldDescription>
                    By sending this form, you agree to the{' '}
                    <Link href="/" variant="inline-link">
                        terms and conditions
                    </Link>
                    .
                </FieldDescription>
            </ExampleGroup>
        </>
    ),
};

export const External: Story = {
    render: () => (
        <>
            <StoryExplanation>
                An external link gets an icon, opens in a new tab, and tells screen readers both in hidden text. An
                icon-only one carries both in its aria-label.
            </StoryExplanation>
            <ExampleGroup>
                <LabeledExample label="internal">
                    <Link href="/" variant="link">
                        View all
                    </Link>
                </LabeledExample>
                <LabeledExample label="external">
                    <Link href="https://example.com/" variant="link">
                        Visit website
                    </Link>
                </LabeledExample>
                <LabeledExample label="external, button look">
                    <Link href="https://example.com/" variant="secondary">
                        Visit website
                    </Link>
                </LabeledExample>
                <LabeledExample label="external, icon-only">
                    <Link
                        href="https://example.com/"
                        variant="secondary"
                        iconOnly
                        icon={<Globe />}
                        aria-label="example.com"
                    />
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};

export const Unstyled: Story = {
    parameters: PSEUDO_STATE_PARAMETERS,
    render: () => (
        <>
            <StoryExplanation>
                This variant has the link&apos;s behaviour, but none of its look: no padding, colors, underline or font.
                Only the focus ring and the cursor are still there: a keyboard user always sees where they are, and a
                disabled link shows that it can&apos;t be clicked. The place that uses it adds its look. If you
                don&apos;t want the ring, remove it there yourself. An external link still opens in a new tab and shows
                its icon.
            </StoryExplanation>
            <ExampleGroup>
                <Link href="/" variant="unstyled">
                    Home
                </Link>
                <Link href="/" variant="unstyled" data-state="focus">
                    Home (focus)
                </Link>
                <Link href="/" variant="unstyled" disabled>
                    Home (disabled)
                </Link>
                <Link href="https://example.com" variant="unstyled">
                    External
                </Link>
            </ExampleGroup>
        </>
    ),
};
