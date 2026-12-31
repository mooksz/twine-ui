import type { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import type { Radio as BaseRadio } from '@base-ui/react/radio';
import type { OmitStrict } from '@/types/omit-strict';

type OptionCardCheckboxBaseUIProps = OmitStrict<
    Omit<BaseCheckbox.Root.Props, 'className'>,
    'inputRef' | 'render' | 'children'
>;

// Without what the group around the radios sets: which one is checked, `readOnly` and `required`.
type OptionCardRadioBaseUIProps = OmitStrict<
    Omit<BaseRadio.Root.Props<string>, 'className'>,
    'inputRef' | 'render' | 'children' | 'defaultChecked' | 'readOnly' | 'required'
>;

type OptionCardCheckboxProps = OptionCardCheckboxBaseUIProps & { type?: 'checkbox' };
type OptionCardRadioProps = OptionCardRadioBaseUIProps & { type: 'radio' };

export type OptionCardTypeProps = OptionCardCheckboxProps | OptionCardRadioProps;
