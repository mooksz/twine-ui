import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import { Radio as BaseRadio } from '@base-ui/react/radio';
import { CheckboxMarker } from '@/components/atoms/checkbox-marker/CheckboxMarker';
import { RadioMarker } from '@/components/atoms/radio-marker/RadioMarker';
import type { OmitStrict } from '@/types/omit-strict';

type OptionCardCheckboxBaseUIProps = OmitStrict<
    Omit<BaseCheckbox.Root.Props, 'className'>,
    'inputRef' | 'render' | 'children'
>;

/** Without what the group around the radios sets: which one is checked, `readOnly` and `required`. */
type OptionCardRadioBaseUIProps = OmitStrict<
    Omit<BaseRadio.Root.Props<string>, 'className'>,
    'inputRef' | 'render' | 'children' | 'defaultChecked' | 'readOnly' | 'required'
>;

type OptionCardCheckboxProps = OptionCardCheckboxBaseUIProps & { type?: 'checkbox' };
type OptionCardRadioProps = OptionCardRadioBaseUIProps & { type: 'radio' };

export type OptionCardTypeProps = OptionCardCheckboxProps | OptionCardRadioProps;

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
