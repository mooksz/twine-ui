import css from './SrOnlyHeadCell.module.scss';

type SrOnlyHeadCellProps = {
    label: string;
};

/** The header of a column without a visible one, like the column of the collapsible buttons. */
export function SrOnlyHeadCell(props: Readonly<SrOnlyHeadCellProps>) {
    const { label } = props;

    return (
        <th role="columnheader" scope="col" className={css.cell}>
            <span className="sr-only">{label}</span>
        </th>
    );
}
