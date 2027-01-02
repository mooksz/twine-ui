'use client';

import css from './SkipLink.module.scss';
import { useDictionary } from '@/hooks/use-dictionary/use-dictionary';

export function SkipLink() {
    const { t } = useDictionary();

    return (
        <a href="#main" className={css['skip-link']}>
            {t('skipLink.label')}
        </a>
    );
}
