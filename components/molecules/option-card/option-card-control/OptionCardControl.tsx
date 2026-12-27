import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import { Radio as BaseRadio } from '@base-ui/react/radio';
import { CheckboxMarker } from '@/components/atoms/checkbox-marker/CheckboxMarker';
import { RadioMarker } from '@/components/atoms/radio-marker/RadioMarker';
import type { OptionCardTypeProps } from '../types/option-card-type-props';

type OptionCardControlProps = { className: string } & OptionCardTypeProps;

export function OptionCardControl(props: Readonly<OptionCardControlProps>) {
    const { className, ...controlProps } = props;

    if (controlProps.type === 'radio') {
        const { type, ...radioProps } = controlProps;

        return <BaseRadio.Root className={className} render={<RadioMarker />} {...radioProps} />;
    }

    const { type, ...checkboxProps } = controlProps;

    return <BaseCheckbox.Root className={className} render={<CheckboxMarker />} {...checkboxProps} />;
}
