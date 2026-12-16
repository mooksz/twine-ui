import { Select as BaseSelect } from '@base-ui/react/select';
import css from './Options.module.scss';
import type { ReactNode } from 'react';
import { CheckboxMarker } from '../../checkbox-marker/CheckboxMarker';
import type { Option } from '../types/options';

type OptionsProps<T> = {
    options: T[];
    optionsRender?: (item: T) => ReactNode;
    multiple?: boolean;
};

export function Options<T extends Option>(props: Readonly<OptionsProps<T>>) {
    const { options, optionsRender, multiple } = props;

    return (
        <>
            {options.map(option => {
                const { label, value, disabled } = option;

                const render = optionsRender?.(option);

                return (
                    <BaseSelect.Item key={value} value={value} className={css.item} disabled={disabled}>
                        {multiple && <BaseSelect.ItemIndicator render={<CheckboxMarker size="sm" />} keepMounted />}

                        {!!render && render}
                        {!render && <BaseSelect.ItemText>{label}</BaseSelect.ItemText>}
                    </BaseSelect.Item>
                );
            })}
        </>
    );
}
