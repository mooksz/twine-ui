import { dictionary } from '@/dictionary/dictionary';
import css from './ToggleHeadCell.module.scss';

export function ToggleHeadCell() {
    return (
        <th role="columnheader" scope="col" className={css.cell}>
            <span className="sr-only">{dictionary('table.moreInfo')}</span>
        </th>
    );
}
