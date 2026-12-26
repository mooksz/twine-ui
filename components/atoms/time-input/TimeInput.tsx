import type { ComponentProps } from 'react';
import { Clock } from 'lucide-react';
import { dictionary } from '@/dictionary/dictionary';
import { Select } from '../select/Select';
import type { Option } from '../select/types/options';
import { createTimeSlots } from './utils/create-time-slots';
import type { OmitStrict } from '@/types/omit-strict';

type TimeInputProps<Multiple extends boolean | undefined = false> = OmitStrict<
    ComponentProps<typeof Select<Option, string, Multiple>>,
    'options' | 'icon'
> & {
    min?: string;
    max?: string;
    step?: number;
};

export function TimeInput<Multiple extends boolean | undefined = false>(props: Readonly<TimeInputProps<Multiple>>) {
    const {
        min = '00:00',
        max = '23:59',
        step = 30,
        placeholder = dictionary('timeInput.placeholder'),
        countLabel = {
            singular: dictionary('timeInput.countLabel.singular'),
            plural: dictionary('timeInput.countLabel.plural'),
        },
        ...rest
    } = props;

    return (
        <Select<Option, string, Multiple>
            options={createTimeSlots({ min, max, step })}
            icon={<Clock />}
            placeholder={placeholder}
            countLabel={countLabel}
            {...rest}
        />
    );
}
