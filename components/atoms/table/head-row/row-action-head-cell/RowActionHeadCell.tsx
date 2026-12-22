import { dictionary } from '@/dictionary/dictionary';
import css from './RowActionHeadCell.module.scss';

type RowActionHeadCellProps = {
    label?: string;
};

export function RowActionHeadCell(props: Readonly<RowActionHeadCellProps>) {
    const { label = dictionary('table.view') } = props;

    return (
        <th role="columnheader" scope="col" className={css.cell}>
            <span className="sr-only">{label}</span>
        </th>
    );
}
