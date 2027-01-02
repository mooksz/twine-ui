'use client';

import type { ComponentProps } from 'react';
import { Clock } from 'lucide-react';
import { useDictionary } from '@/hooks/use-dictionary/use-dictionary';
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
    const { t } = useDictionary();
    const {
        min = '00:00',
        max = '23:59',
        step = 30,
        placeholder = t('timeInput.placeholder'),
        countLabel = ({ count }) =>
            count === 1 ? t('timeInput.countLabel.singular', { count }) : t('timeInput.countLabel.plural', { count }),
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
