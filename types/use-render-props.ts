import type { useRender } from '@base-ui/react/use-render';
import type { JSX, ReactElement, Ref } from 'react';

/**
 * The props of a component that renders through `useRender`, with its default
 * tag. `render` can change the tag, so `ref` takes a ref to any HTML element.
 */
export type UseRenderProps<Tag extends keyof JSX.IntrinsicElements> = Omit<
    useRender.ComponentProps<Tag>,
    'ref' | 'render'
> & {
    ref?: Ref<HTMLElement>;
    render?: ReactElement;
};
