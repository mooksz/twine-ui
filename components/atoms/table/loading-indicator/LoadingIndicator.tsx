import { dictionary } from '@/dictionary/dictionary';
import { Spinner } from '../../spinner/Spinner';

export function LoadingIndicator() {
    return (
        <>
            <Spinner size="md" />
            <span className="sr-only">{dictionary('table.loading')}</span>
        </>
    );
}
