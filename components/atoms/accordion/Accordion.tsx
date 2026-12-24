'use client';

import { Accordion as BaseAccordion } from '@base-ui/react/accordion';
import css from './Accordion.module.scss';
import type { ReactNode } from 'react';
import { clsx } from 'clsx';
import type { WithoutStyle } from '@/types/without-style';
import { Chevron } from '../chevron/Chevron';

type AccordionItem = {
    value: string;
    title: ReactNode;
    content: ReactNode;
};

type AccordionBaseUIProps = Omit<WithoutStyle<BaseAccordion.Root.Props<string>>, 'children'>;

type AccordionProps = {
    items: AccordionItem[];
    headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
    className?: string;
} & AccordionBaseUIProps;

export function Accordion(props: Readonly<AccordionProps>) {
    const { items, headingLevel = 3, hiddenUntilFound = true, className, ...rest } = props;

    const HeadingTag = `h${headingLevel}` as const;

    return (
        <BaseAccordion.Root className={clsx(css.accordion, className)} hiddenUntilFound={hiddenUntilFound} {...rest}>
            {items.map(item => {
                const { value, title, content } = item;

                return (
                    <BaseAccordion.Item key={value} value={value} className={css.item}>
                        <BaseAccordion.Header render={<HeadingTag />}>
                            <BaseAccordion.Trigger
                                className={css.trigger}
                                render={(triggerProps, state) => (
                                    <button type="button" {...triggerProps}>
                                        {title}
                                        <Chevron orientation={state.open ? 'up' : 'down'} className={css.chevron} />
                                    </button>
                                )}
                            />
                        </BaseAccordion.Header>
                        <BaseAccordion.Panel className={css.panel}>
                            <div className={css['panel-content']}>{content}</div>
                        </BaseAccordion.Panel>
                    </BaseAccordion.Item>
                );
            })}
        </BaseAccordion.Root>
    );
}
