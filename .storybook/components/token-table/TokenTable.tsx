import { Table } from '../table/Table';

type TokenTableProps = {
    /** Custom properties, e.g. `--spacing-lg`. */
    tokens: readonly string[];
};

/** A row per token, with its name and the value the page resolves it to. */
export function TokenTable(props: Readonly<TokenTableProps>) {
    const { tokens } = props;

    const rootStyle = getComputedStyle(document.documentElement);

    return (
        <Table
            headers={['Token', 'Value']}
            rows={tokens.map(token => [<code key={token}>{token}</code>, rootStyle.getPropertyValue(token).trim()])}
        />
    );
}
