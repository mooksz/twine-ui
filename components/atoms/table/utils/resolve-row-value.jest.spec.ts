// Generated from resolve-row-value.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { resolveRowValue } from './resolve-row-value';

type Person = { name: string };

const JANE: Person = { name: 'Jane Doe' };

function describePerson(person: Person, rowIndex: number) {
    return `${person.name} in row ${rowIndex}`;
}

describe('resolveRowValue', () => {
    it('returns a value as it is', () => {
        expect(resolveRowValue({ value: 'highlighted', row: JANE, rowIndex: 0 })).toBe('highlighted');
    });

    it('returns undefined without a value', () => {
        expect(resolveRowValue({ value: undefined, row: JANE, rowIndex: 0 })).toBeUndefined();
    });

    it('calls a function with the row and its index and returns its result', () => {
        expect(resolveRowValue({ value: describePerson, row: JANE, rowIndex: 2 })).toBe('Jane Doe in row 2');
    });
});
