import type { Decorator } from '@storybook/nextjs';
import { FormControlWrapper } from '../components/form-control-wrapper/FormControlWrapper';

/** Renders a story as wide as a form control in a form. */
export const withFormControlWrapper: Decorator = Story => (
    <FormControlWrapper>
        <Story />
    </FormControlWrapper>
);
