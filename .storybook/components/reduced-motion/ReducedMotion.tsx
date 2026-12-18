import { useEffect, type ReactNode } from 'react';
import { forceReducedMotion } from '../../utils/force-reduced-motion';

type ReducedMotionProps = {
    children: ReactNode;
};

/** Shows the whole page as a visitor who prefers reduced motion gets it, while this is on it. */
export function ReducedMotion(props: Readonly<ReducedMotionProps>) {
    const { children } = props;

    useEffect(() => forceReducedMotion(), []);

    return children;
}
