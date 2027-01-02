import { describe, expect, it } from 'vitest';
import { getDictionary } from './get-dictionary';

describe('getDictionary', () => {
    it("gives the messages in the current locale's language by default", () => {
        const { t } = getDictionary();

        expect(t('table.selectedCount', { count: 2 })).toBe('2 selected');
    });
});
