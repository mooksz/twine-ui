// Generated from resolve-selection.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { resolveSelection } from './resolve-selection';

type Person = { id: number };

describe('resolveSelection', () => {
    it('returns lists as they are', () => {
        const selection = resolveSelection<Person>({
            referenceField: 'id',
            selectedItems: ['1'],
            disabledItems: ['2'],
            onSelect: jest.fn(),
        });

        expect(selection).toEqual({ selectedItems: ['1'], disabledItems: ['2'], areAllDisabled: false });
    });

    it('calls functions for their lists', () => {
        const selection = resolveSelection<Person>({
            referenceField: 'id',
            selectedItems: () => ['1'],
            disabledItems: () => ['2'],
            onSelect: jest.fn(),
        });

        expect(selection).toEqual({ selectedItems: ['1'], disabledItems: ['2'], areAllDisabled: false });
    });

    it('disables everything when disabledItems is true', () => {
        const selection = resolveSelection<Person>({
            referenceField: 'id',
            selectedItems: [],
            disabledItems: true,
            onSelect: jest.fn(),
        });

        expect(selection).toEqual({ selectedItems: [], disabledItems: [], areAllDisabled: true });
    });

    it('disables nothing without disabledItems', () => {
        const selection = resolveSelection<Person>({ referenceField: 'id', selectedItems: [], onSelect: jest.fn() });

        expect(selection).toEqual({ selectedItems: [], disabledItems: [], areAllDisabled: false });
    });
});
