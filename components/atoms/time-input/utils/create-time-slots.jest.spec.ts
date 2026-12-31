// Generated from create-time-slots.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { createTimeSlots } from './create-time-slots';

describe('createTimeSlots', () => {
    it('lists the times from min up to and including max, a step apart', () => {
        const slots = createTimeSlots({ min: '09:00', max: '10:00', step: 30 });

        expect(slots).toEqual([
            { label: '09:00', value: '09:00' },
            { label: '09:30', value: '09:30' },
            { label: '10:00', value: '10:00' },
        ]);
    });

    it('stops at the last time before max when a step skips past it', () => {
        const slots = createTimeSlots({ min: '09:00', max: '09:50', step: 20 });

        expect(slots.map(slot => slot.value)).toEqual(['09:00', '09:20', '09:40']);
    });

    it('starts at midnight, and pads single-digit hours and minutes with a zero', () => {
        const slots = createTimeSlots({ min: '00:00', max: '01:05', step: 65 });

        expect(slots.map(slot => slot.value)).toEqual(['00:00', '01:05']);
    });

    it('throws on a step below 1 minute', () => {
        expect(() => createTimeSlots({ min: '09:00', max: '10:00', step: 0 })).toThrow(
            'A TimeInput needs a step of at least 1 minute.',
        );
    });
});
