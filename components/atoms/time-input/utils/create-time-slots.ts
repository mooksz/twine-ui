import type { Option } from '../../select/types/options';
import { toMinutes } from './to-minutes';
import { toTime } from './to-time';

type CreateTimeSlotsOptions = {
    min: string;
    max: string;
    step: number;
};

export function createTimeSlots(options: CreateTimeSlotsOptions) {
    const { min, max, step } = options;
    const slots: Option[] = [];

    if (step < 1) throw new Error('A TimeInput needs a step of at least 1 minute.');

    for (let minutes = toMinutes(min); minutes <= toMinutes(max); minutes += step) {
        const time = toTime(minutes);
        slots.push({ label: time, value: time });
    }

    return slots;
}
