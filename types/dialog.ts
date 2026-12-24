import type { ComponentProps } from 'react';
import type { WithoutStyle } from './without-style';

export type DialogSize = 'md' | 'lg';

/** What a dialog's popup takes, without what the dialog sets on it itself. */
export type DialogPopupProps = Omit<
    WithoutStyle<ComponentProps<'div'>>,
    'aria-describedby' | 'aria-labelledby' | 'hidden' | 'ref' | 'role' | 'tabIndex' | 'title'
> & {
    'aria-describedby'?: never;
    'aria-labelledby'?: never;
};
