'use client';

import { CSPProvider as BaseCSPProvider } from '@base-ui/react/csp-provider';
import { type ReactNode, useState } from 'react';
import { CSPContext } from './csp-context';

type CSPProviderProps = {
    /** The nonce in the page's Content-Security-Policy header, new for every request. */
    nonce?: string;
    children: ReactNode;
};

/** Gives the page's nonce to every `<style>` tag that our components and Base UI's render. */
export function CSPProvider(props: Readonly<CSPProviderProps>) {
    const { nonce, children } = props;
    /*
     * The browser only accepts the nonce the page was loaded with. router.refresh() re-renders the
     * layout with a new one, but doesn't remount it, so this state keeps the first.
     */
    const [contextValue] = useState({ nonce });

    return (
        <CSPContext value={contextValue}>
            <BaseCSPProvider nonce={contextValue.nonce}>{children}</BaseCSPProvider>
        </CSPContext>
    );
}
