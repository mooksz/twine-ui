import { Field } from '@base-ui/react/field';
import { Radio as BaseRadio } from '@base-ui/react/radio';
import css from './Radio.module.scss';
import type { ReactNode } from 'react';
import { RadioMarker } from '../../radio-marker/RadioMarker';

type RadioProps = {
    label: ReactNode;
    value: string;
    disabled?: boolean;
};

export function Radio(props: Readonly<RadioProps>) {
    const { label, value, disabled } = props;

    return (
        <Field.Item disabled={disabled}>
            <Field.Label className={css.radio}>
                <BaseRadio.Root value={value} className={css.marker} render={<RadioMarker />} />
                <span>{label}</span>
            </Field.Label>
        </Field.Item>
    );
}
