import { dictionary } from '@/dictionary/dictionary';
import css from './ToggleHeadCell.module.scss';

type ToggleHeadCellProps = {
    label?: string;
};

export function ToggleHeadCell(props: Readonly<ToggleHeadCellProps>) {
    const { label = dictionary('table.moreInfo') } = props;

    return (
        <th role="columnheader" scope="col" className={css.cell}>
            <span className="sr-only">{label}</span>
        </th>
    );
}
