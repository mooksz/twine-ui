import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import { Field } from '@base-ui/react/field';
import css from './CheckboxItem.module.scss';
import type { ReactNode } from 'react';
import { clsx } from 'clsx';
import { CheckboxMarker } from '../checkbox-marker/CheckboxMarker';
import type { OmitStrict } from '@/types/omit-strict';

type CheckboxItemBaseUIProps = OmitStrict<Omit<BaseCheckbox.Root.Props, 'className'>, 'inputRef' | 'render'>;

type CheckboxItemProps = CheckboxItemBaseUIProps & {
    label: ReactNode;
    className?: string;
};

export function CheckboxItem(props: Readonly<CheckboxItemProps>) {
    const { label, disabled, className, ...rest } = props;

    return (
        <Field.Item className={css['checkbox-item']} disabled={disabled}>
            <Field.Label className={clsx(css.label, className)}>
                <BaseCheckbox.Root className={css.marker} render={<CheckboxMarker />} {...rest} />
                <span>{label}</span>
            </Field.Label>
        </Field.Item>
    );
}
