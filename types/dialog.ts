import type { ComponentProps } from 'react';
import type { OmitStrict } from './omit-strict';

export type DialogSize = 'md' | 'lg';

/** What a dialog's popup takes, without what the dialog sets on it itself. */
export type DialogPopupProps = OmitStrict<
    Omit<ComponentProps<'div'>, 'title'>,
    'aria-describedby' | 'aria-labelledby' | 'hidden' | 'ref' | 'role' | 'tabIndex'
>;
