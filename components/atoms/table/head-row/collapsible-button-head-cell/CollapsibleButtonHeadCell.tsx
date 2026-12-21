import { dictionary } from '@/dictionary/dictionary';
import css from './CollapsibleButtonHeadCell.module.scss';

type CollapsibleButtonHeadCellProps = {
    label?: string;
};

export function CollapsibleButtonHeadCell(props: Readonly<CollapsibleButtonHeadCellProps>) {
    const { label = dictionary('table.moreInfoHeader') } = props;

    return (
        <th role="columnheader" scope="col" className={css.cell}>
            <span className="sr-only">{label}</span>
        </th>
    );
}
