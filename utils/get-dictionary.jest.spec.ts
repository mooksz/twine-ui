// Generated from get-dictionary.spec.ts by `pnpm jest:sync`: edit that file, not this one.
import { getDictionary } from './get-dictionary';

describe('getDictionary', () => {
    it("gives the messages in the current locale's language by default", () => {
        const { t } = getDictionary();

        expect(t('table.selectedCount', { count: 2 })).toBe('2 selected');
    });

    it('gives the messages in the language of its own locale', () => {
        const { t } = getDictionary('en');

        expect(t('table.selectedCount', { count: 2 })).toBe('2 selected');
    });
});
