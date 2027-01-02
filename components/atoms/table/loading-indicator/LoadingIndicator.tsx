'use client';

import { useDictionary } from '@/hooks/use-dictionary/use-dictionary';
import { Spinner } from '../../spinner/Spinner';

export function LoadingIndicator() {
    const { t } = useDictionary();

    return (
        <>
            <Spinner size="md" />
            <span className="sr-only">{t('table.loading')}</span>
        </>
    );
}
