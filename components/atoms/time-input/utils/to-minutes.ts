import { MINUTES_PER_HOUR } from '../consts/minutes-per-hour';

export function toMinutes(time: string) {
    const [hours, minutes] = time.split(':').map(Number);

    return hours * MINUTES_PER_HOUR + minutes;
}
