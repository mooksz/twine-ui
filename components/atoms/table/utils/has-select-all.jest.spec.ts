// Generated from has-select-all.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import type { TableSelectableConfig } from '../types/table-selectable-config';
import { hasSelectAll } from './has-select-all';

type Person = { id: number; name: string };

const PEOPLE: Person[] = [
    { id: 1, name: 'Jane Doe' },
    { id: 2, name: 'John Smith' },
];

const SELECTABLE_CONFIG: TableSelectableConfig<Person> = {
    referenceField: 'id',
    selectedItems: [],
    onSelect: jest.fn(),
    onSelectAll: jest.fn(),
};

describe('hasSelectAll', () => {
    it.each([
        { selectAllPosition: undefined, top: true, bottom: false },
        { selectAllPosition: 'top', top: true, bottom: false },
        { selectAllPosition: 'bottom', top: false, bottom: true },
        { selectAllPosition: 'both', top: true, bottom: true },
    ] as const)(
        'returns $top for the top and $bottom for the bottom with selectAllPosition $selectAllPosition',
        ({ selectAllPosition, top, bottom }) => {
            const options = { rows: PEOPLE, selectableConfig: { ...SELECTABLE_CONFIG, selectAllPosition } };

            expect(hasSelectAll({ ...options, position: 'top' })).toBe(top);
            expect(hasSelectAll({ ...options, position: 'bottom' })).toBe(bottom);
        },
    );

    it.each([
        { reason: 'without onSelectAll', rows: PEOPLE, config: { onSelectAll: undefined } },
        { reason: 'without rows', rows: [], config: {} },
        { reason: 'when every row is disabled', rows: PEOPLE, config: { disabledItems: [1, 2] } },
    ])('returns false $reason', ({ rows, config }) => {
        const isShown = hasSelectAll({
            rows,
            selectableConfig: { ...SELECTABLE_CONFIG, ...config },
            position: 'top',
        });

        expect(isShown).toBe(false);
    });
});
