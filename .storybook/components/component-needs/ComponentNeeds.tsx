import { COMPONENT_NEEDS } from '../../consts/component-needs';

type ComponentNeedsProps = {
    /** The docs page's title: `Atoms/Button`, or a page below it, `Atoms/Table/Sortable`. */
    title: string;
};

/** What to copy along with a component, on its docs page. Renders nothing on a page that isn't a component's. */
export function ComponentNeeds(props: Readonly<ComponentNeedsProps>) {
    const { title } = props;
    const component = title.split('/').slice(0, 2).join('/');
    const needs = COMPONENT_NEEDS[component];

    if (!needs) return null;

    return (
        <>
            <h2>Needs</h2>
            {needs.length === 0 ? (
                <p>Only its own directory, and the base every component needs.</p>
            ) : (
                <>
                    <p>Copy these along with its own directory, and the base every component needs.</p>
                    <ul>
                        {needs.map(({ label, paths }) => (
                            <li key={label}>
                                {label}:{' '}
                                {paths.map((path, index) => (
                                    <span key={path}>
                                        {index > 0 && ', '}
                                        <code>{path}</code>
                                    </span>
                                ))}
                            </li>
                        ))}
                    </ul>
                </>
            )}
        </>
    );
}
