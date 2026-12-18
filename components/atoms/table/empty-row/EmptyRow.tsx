import css from './EmptyRow.module.scss';

type EmptyRowProps = {
    columnCount: number;
    text: string;
};

export function EmptyRow(props: Readonly<EmptyRowProps>) {
    const { columnCount, text } = props;

    return (
        <tr>
            <td colSpan={columnCount} className={css.cell}>
                {text}
            </td>
        </tr>
    );
}
