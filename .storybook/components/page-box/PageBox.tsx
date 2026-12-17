import type { ReactNode } from 'react';
import css from './PageBox.module.scss';

type PageBoxProps = {
    children: ReactNode;
};

/** A box taller than the screen that stands in for a page's content, so a story can scroll the page. */
export function PageBox(props: Readonly<PageBoxProps>) {
    const { children } = props;

    return (
        <div className={css['page-box']} data-story-helper="unwrap">
            {children}
        </div>
    );
}
