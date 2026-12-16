import css from './SkipLink.module.scss';
import { dictionary } from '@/dictionary/dictionary';

export function SkipLink() {
    return (
        <a href="#main" className={css['skip-link']}>
            {dictionary('skipLink.label')}
        </a>
    );
}
