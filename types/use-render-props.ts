import type { useRender } from '@base-ui/react/use-render';
import type { JSX, Ref } from 'react';

/** `render` can change the tag, so `ref` takes a ref to any HTML element, not only to the default tag. */
export type UseRenderProps<Tag extends keyof JSX.IntrinsicElements> = Omit<useRender.ComponentProps<Tag>, 'ref'> & {
    ref?: Ref<HTMLElement>;
};
