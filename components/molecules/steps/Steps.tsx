import type { ComponentProps } from 'react';
import { Heading, type HeadingProps } from '@/components/atoms/heading/Heading';
import { StepChip } from '@/components/atoms/step-chip/StepChip';
import { Text } from '@/components/atoms/text/Text';
import type { WithoutStyle } from '@/types/without-style';
import css from './Steps.module.scss';
import { clsx } from 'clsx';

type Step = {
    title: string;
    text: string;
};

export type StepsProps = Omit<WithoutStyle<ComponentProps<'ol'>>, 'children'> & {
    steps: Step[];
    headingLevel?: HeadingProps['level'];
};

export function Steps(props: Readonly<StepsProps>) {
    const { steps, headingLevel = 3, className, ...rest } = props;

    return (
        // Safari drops the list role from a list with list-style-type: none.
        // eslint-disable-next-line jsx-a11y/no-redundant-roles
        <ol role="list" className={clsx(css.steps, className)} {...rest}>
            {steps.map((step, index) => (
                // The index as key: two steps may share a title.
                <li key={index}>
                    <StepChip step={index + 1} aria-hidden className={css['step-chip']} />
                    <Heading level={headingLevel} size={5}>
                        {step.title}
                    </Heading>
                    <Text size="sm">{step.text}</Text>
                </li>
            ))}
        </ol>
    );
}
