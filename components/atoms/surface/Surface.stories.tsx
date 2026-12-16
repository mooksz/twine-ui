import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { Button } from '../button/Button';
import { EmailInput } from '../email-input/EmailInput';
import { Form } from '../form/Form';
import { FormField } from '../form-field/FormField';
import { FormFieldColumn } from '../form-grid/form-field-column/FormFieldColumn';
import { FormFieldRow } from '../form-grid/form-field-row/FormFieldRow';
import { Column } from '../grid/column/Column';
import { Row } from '../grid/row/Row';
import { Input } from '../input/Input';
import { Text } from '../text/Text';
import { Textarea } from '../textarea/Textarea';
import { Surface } from './Surface';

const meta = {
    title: 'Atoms/Surface',
    component: Surface,
    args: {
        padding: 'md',
        children: <Text noMarginBottom>Orders ship the next working day and arrive within three working days.</Text>,
    },
    argTypes: {
        children: { control: false },
        render: { control: false },
    },
} satisfies Meta<typeof Surface>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
};

export const Padding: Story = {
    render: () => (
        <ExampleGroup>
            <LabeledExample label="sm">
                <Surface padding="sm">
                    <Text noMarginBottom>Orders arrive within three working days.</Text>
                </Surface>
            </LabeledExample>
            <LabeledExample label="md">
                <Surface>
                    <Text noMarginBottom>Orders arrive within three working days.</Text>
                </Surface>
            </LabeledExample>
            <LabeledExample label="lg">
                <Surface padding="lg">
                    <Text noMarginBottom>Orders arrive within three working days.</Text>
                </Surface>
            </LabeledExample>
            <LabeledExample label="none">
                <Surface padding="none">
                    <Text noMarginBottom>Orders arrive within three working days.</Text>
                </Surface>
            </LabeledExample>
        </ExampleGroup>
    ),
};

export const AroundAForm: Story = {
    render: () => (
        <Surface padding="lg">
            <Form onSubmit={event => event.preventDefault()}>
                <FormFieldRow>
                    <FormFieldColumn spanTablet={6}>
                        <FormField
                            label="Name"
                            control={
                                <Input name="name" required autoComplete="name" placeholder="First and last name" />
                            }
                        />
                    </FormFieldColumn>
                    <FormFieldColumn spanTablet={6}>
                        <FormField
                            label="Email address"
                            control={
                                <EmailInput name="email" required autoComplete="email" placeholder="name@example.com" />
                            }
                        />
                    </FormFieldColumn>
                </FormFieldRow>
                <FormFieldRow>
                    <FormFieldColumn>
                        <FormField
                            label="Message"
                            control={<Textarea name="message" required placeholder="How can we help?" />}
                        />
                    </FormFieldColumn>
                </FormFieldRow>
                <Row>
                    <Column>
                        <Row justify="end">
                            <Button type="submit">Send</Button>
                        </Row>
                    </Column>
                </Row>
            </Form>
        </Surface>
    ),
};
