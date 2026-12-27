import css from './SkipLink.module.scss';
import { t } from '@/dictionary/dictionary';

export function SkipLink() {
    return (
        <a href="#main" className={css['skip-link']}>
            {t('skipLink.label')}
        </a>
    );
}
