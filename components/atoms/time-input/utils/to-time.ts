import { MINUTES_PER_HOUR } from '../consts/minutes-per-hour';

export function toTime(totalMinutes: number) {
    const hours = String(Math.floor(totalMinutes / MINUTES_PER_HOUR)).padStart(2, '0');
    const minutes = String(totalMinutes % MINUTES_PER_HOUR).padStart(2, '0');

    return `${hours}:${minutes}`;
}
