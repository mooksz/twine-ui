'use client';

import { useDictionary } from '@/hooks/use-dictionary/use-dictionary';

type DictionaryTextProps = {
    messageKey: 'table.error' | 'table.moreInfo' | 'table.noResults' | 'table.view';
};

/** A text for the parts of the Table that render on the server, where `useDictionary` doesn't work. */
export function DictionaryText(props: Readonly<DictionaryTextProps>) {
    const { messageKey } = props;
    const { t } = useDictionary();

    return t(messageKey);
}
