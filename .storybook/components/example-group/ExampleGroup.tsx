import type { ReactNode } from 'react';
import { clsx } from 'clsx';
import css from './ExampleGroup.module.scss';

type ExampleGroupLayout = 'side-by-side' | 'stacked' | 'full-width';

type ExampleGroupProps = {
    title?: string;
    /** `side-by-side` (default), `stacked`, or `full-width`: stacked, each the full width (e.g. a grid Row). */
    layout?: ExampleGroupLayout;
    children: ReactNode;
};

/** A group of examples in a story: side by side and wrapping, stacked, or stacked at full width. Groups in a row stack, spaced apart; don't nest them. */
export function ExampleGroup(props: Readonly<ExampleGroupProps>) {
    const { title, layout = 'side-by-side', children } = props;

    return (
        <section className={css['example-group']} data-story-helper="unwrap">
            {title && (
                <h2 className={css.title} data-story-helper="omit">
                    {title}
                </h2>
            )}
            <div className={clsx(css.examples, css[layout])} data-story-helper="unwrap">
                {children}
            </div>
        </section>
    );
}
