// Generated from get-column-key.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { getColumnKey } from './get-column-key';

describe('getColumnKey', () => {
    it("returns the column's header", () => {
        const key = getColumnKey({ header: 'Name', renderer: 'Jane Doe' });

        expect(key).toBe('Name');
    });

    it("returns the column's alternativeKey instead of its header", () => {
        const key = getColumnKey({ header: 'Name', alternativeKey: 'full-name', renderer: 'Jane Doe' });

        expect(key).toBe('full-name');
    });
});
