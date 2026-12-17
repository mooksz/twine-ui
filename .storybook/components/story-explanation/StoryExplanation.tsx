import type { ReactNode } from 'react';
import css from './StoryExplanation.module.scss';

type StoryExplanationProps = {
    children: ReactNode;
};

/** Explains a story above it (what it shows, how to test it), on its docs page and on the story itself. */
export function StoryExplanation(props: Readonly<StoryExplanationProps>) {
    const { children } = props;

    return (
        <p className={css['story-explanation']} data-story-helper="omit">
            {children}
        </p>
    );
}
