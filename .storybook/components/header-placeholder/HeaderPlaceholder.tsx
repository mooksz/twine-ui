import type { ReactNode } from 'react';
import css from './HeaderPlaceholder.module.scss';

type HeaderPlaceholderProps = {
    children: ReactNode;
};

/** Stands in for a header: absolutely positioned content, like a navigation panel, hangs below it. */
export function HeaderPlaceholder(props: Readonly<HeaderPlaceholderProps>) {
    const { children } = props;

    return (
        <div className={css['header-placeholder']} data-story-helper="unwrap">
            {children}
        </div>
    );
}
