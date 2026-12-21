import { mergeProps } from '@base-ui/react/merge-props';
import {
    cloneElement,
    createElement,
    type ComponentProps,
    type ElementType,
    type JSX,
    type ReactElement,
    type Ref,
} from 'react';
import { isFunc } from './is-func';

type TagName = keyof JSX.IntrinsicElements;

export type RenderElementProps<Tag extends TagName> = Omit<ComponentProps<Tag>, 'ref'> & {
    ref?: Ref<HTMLElement>;
    render?: ReactElement;
};

type RenderElementOptions<Tag extends TagName> = {
    defaultTagName: Tag;
    props: RenderElementProps<Tag>;
};

function setRef(ref: NonNullable<Ref<HTMLElement>>, node: HTMLElement | null) {
    if (isFunc(ref)) {
        const cleanup = ref(node);

        return isFunc(cleanup) ? cleanup : () => ref(null);
    }

    ref.current = node;

    return () => {
        ref.current = null;
    };
}

function mergeRefs(refs: (Ref<HTMLElement> | undefined)[]) {
    const presentRefs = refs.filter(ref => ref !== undefined && ref !== null);

    if (presentRefs.length < 2) return presentRefs[0];

    // React 19 calls the returned cleanup on unmount instead of calling the callback ref with null.
    return (node: HTMLElement | null) => {
        const cleanups = presentRefs.map(ref => setRef(ref, node));

        return () => cleanups.forEach(cleanup => cleanup());
    };
}

export function renderElement<Tag extends TagName>(options: RenderElementOptions<Tag>) {
    const { defaultTagName, props } = options;
    const { render, ...rest } = props;

    if (!render) return createElement(defaultTagName, rest);

    const renderedElement = render as ReactElement<ComponentProps<ElementType>>;
    const renderProps = renderedElement.props;
    const ref = mergeRefs([rest.ref, renderProps.ref]);

    return cloneElement(renderedElement, { ...mergeProps<ElementType>(rest, renderProps), ref });
}
