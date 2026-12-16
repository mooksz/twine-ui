import { Select as BaseSelect } from '@base-ui/react/select';
import css from './GroupedOptions.module.scss';
import { Fragment, type ReactNode } from 'react';
import { Options } from '../options/Options';
import type { GroupOptions, Option } from '../types/options';

type GroupedOptionsProps<T> = {
    groups: GroupOptions<T>[];
    optionsRender?: (item: T) => ReactNode;
    multiple?: boolean;
};

export function GroupedOptions<T extends Option>(props: Readonly<GroupedOptionsProps<T>>) {
    const { groups, optionsRender, multiple } = props;

    return (
        <>
            {groups.map((group, index) => {
                const { label, options } = group;
                const isLastGroup = index === groups.length - 1;

                return (
                    <Fragment key={options[0].value}>
                        <BaseSelect.Group>
                            <BaseSelect.GroupLabel className={css['group-label']}>{label}</BaseSelect.GroupLabel>

                            <Options options={options} optionsRender={optionsRender} multiple={multiple} />
                        </BaseSelect.Group>

                        {!isLastGroup && <BaseSelect.Separator className={css.separator} />}
                    </Fragment>
                );
            })}
        </>
    );
}
