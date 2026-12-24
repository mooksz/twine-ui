import { describe, expect, it, vi } from 'vitest';
import { getSelectableRowKeys } from './get-selectable-row-keys';

describe('getSelectableRowKeys', () => {
    it('returns the referenceField of every row that is not disabled', () => {
        const rowKeys = getSelectableRowKeys({
            rows: [
                { id: 1, name: 'Jane Doe' },
                { id: 2, name: 'John Smith' },
            ],
            selectableConfig: { referenceField: 'id', selectedItems: [], disabledItems: [2], onSelect: vi.fn() },
        });

        expect(rowKeys).toEqual([1]);
    });
});
