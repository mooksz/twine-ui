import type { Option } from '../../select/types/options';
import { MINUTES_PER_HOUR } from '../consts/minutes-per-hour';

type CreateTimeSlotsOptions = {
    min: string;
    max: string;
    step: number;
};

function toMinutes(time: string) {
    const [hours, minutes] = time.split(':').map(Number);

    return hours * MINUTES_PER_HOUR + minutes;
}

function toTime(totalMinutes: number) {
    const hours = String(Math.floor(totalMinutes / MINUTES_PER_HOUR)).padStart(2, '0');
    const minutes = String(totalMinutes % MINUTES_PER_HOUR).padStart(2, '0');

    return `${hours}:${minutes}`;
}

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
