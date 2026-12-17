import type { ReactNode } from 'react';
import css from './ContainingBlock.module.scss';

type ContainingBlockProps = {
    children: ReactNode;
};

/** A box that absolutely positioned content is placed in, so a story shows it in the box instead of in the page's corner. */
export function ContainingBlock(props: Readonly<ContainingBlockProps>) {
    const { children } = props;

    return (
        <div className={css['containing-block']} data-story-helper="unwrap">
            {children}
        </div>
    );
}
