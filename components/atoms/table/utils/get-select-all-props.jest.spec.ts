// Generated from get-select-all-props.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { getSelectAllProps } from './get-select-all-props';

type Person = { id: number; name: string };

const PEOPLE: Person[] = [
    { id: 1, name: 'Jane Doe' },
    { id: 2, name: 'John Smith' },
    { id: 3, name: 'Alex Johnson' },
];

describe('getSelectAllProps', () => {
    it('is null without onSelectAll', () => {
        const selectAllProps = getSelectAllProps({
            rows: PEOPLE,
            selectable: { referenceField: 'id', selectedItems: [], onSelect: jest.fn() },
        });

        expect(selectAllProps).toBeNull();
    });

    it('is null when every row shown is disabled', () => {
        const selectAllProps = getSelectAllProps({
            rows: PEOPLE,
            selectable: {
                referenceField: 'id',
                selectedItems: [],
                onSelect: jest.fn(),
                onSelectAll: jest.fn(),
                disabledItems: [1, 2, 3],
            },
        });

        expect(selectAllProps).toBeNull();
    });

    it('is indeterminate when some rows are selected, and reports only the rows it changes', () => {
        const onSelectAll = jest.fn();
        const selectAllProps = getSelectAllProps({
            rows: PEOPLE,
            selectable: {
                referenceField: 'id',
                selectedItems: [99, 1],
                onSelect: jest.fn(),
                onSelectAll,
                disabledItems: [3],
            },
        });

        selectAllProps?.onCheckedChange(true);

        expect(selectAllProps).toMatchObject({ checked: false, indeterminate: true });
        expect(onSelectAll).toHaveBeenCalledWith({ selectedItems: [99, 1, 2], changedItems: [2], checked: true });
    });
});
