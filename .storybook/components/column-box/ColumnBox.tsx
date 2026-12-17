import type { ReactNode } from 'react';
import css from './ColumnBox.module.scss';

type ColumnBoxProps = {
    children: ReactNode;
};

/** Fills a grid Column with a visible box, so a story shows where the Column sits. */
export function ColumnBox(props: Readonly<ColumnBoxProps>) {
    const { children } = props;

    return (
        <div className={css['column-box']} data-story-helper="unwrap">
            {children}
        </div>
    );
}
