'use client';

import { type ReactNode, useEffect, useEffectEvent, useLayoutEffect, useRef } from 'react';
import { flushSync } from 'react-dom';
import { useContextOrDie } from '@/hooks/use-context-or-die/use-context-or-die';
import { CollapsibleRowsContext } from '../../../collapsible-rows-provider/collapsible-rows-context';

type UntilFoundContentProps = {
    rowKey: string;
    onToggle?: (open: boolean) => void;
    children: ReactNode;
};

/** The content of a row that opens, which the browser's page search also finds while the row is closed. */
export function UntilFoundContent(props: Readonly<UntilFoundContentProps>) {
    const { rowKey, onToggle, children } = props;
    const contentRef = useRef<HTMLDivElement>(null);
    const { openRowKeys, toggleRow } = useContextOrDie(CollapsibleRowsContext);

    const isOpen = openRowKeys.includes(rowKey);

    const onBeforeMatchContent = useEffectEvent(() => {
        // The event bubbles, so it also comes from an `until-found` element inside the content of an open row.
        if (isOpen) return;

        // Rerenders right away: the browser scrolls to the match straight after this event.
        flushSync(() => toggleRow(rowKey));
        onToggle?.(true);
    });

    // React only sets `hidden` as a boolean, so the value is set on the element itself.
    useLayoutEffect(() => {
        if (isOpen) return;

        contentRef.current?.setAttribute('hidden', 'until-found');
    }, [isOpen]);

    // The browser fires `beforematch` when its page search finds text in the element. React has no prop for it.
    useEffect(() => {
        const content = contentRef.current;

        content?.addEventListener('beforematch', onBeforeMatchContent);

        return () => content?.removeEventListener('beforematch', onBeforeMatchContent);
    }, []);

    return (
        <div ref={contentRef} hidden={!isOpen}>
            {children}
        </div>
    );
}
