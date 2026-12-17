import { DEFAULT_LOCALE, LOCALES } from './locales';

describe('LOCALES', () => {
    it('holds the default locale', () => {
        expect(LOCALES).toContain(DEFAULT_LOCALE);
    });
});
