import type { ReactNode } from 'react';
import css from './ScrollBox.module.scss';

type ScrollBoxProps = {
    children: ReactNode;
};

/** A box with a fixed height that scrolls its content, so a story shows the scrollbar. */
export function ScrollBox(props: Readonly<ScrollBoxProps>) {
    const { children } = props;

    return (
        <div
            role="region"
            aria-label="Scrollable content"
            // Lets a keyboard user scroll it.
            // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
            tabIndex={0}
            className={css['scroll-box']}
            data-story-helper="unwrap"
        >
            {children}
        </div>
    );
}
