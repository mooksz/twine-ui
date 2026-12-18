import { LoaderCircle } from 'lucide-react';
import { dictionary } from '@/dictionary/dictionary';
import css from './LoadingIndicator.module.scss';

export function LoadingIndicator() {
    return (
        <>
            <LoaderCircle className={css.spinner} />
            <span className="sr-only">{dictionary('table.loading')}</span>
        </>
    );
}
