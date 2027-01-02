// Generated from DictionaryText.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render } from '@testing-library/react';
import { DictionaryText } from './DictionaryText';
import { DICTIONARIES } from '@/dictionary/dictionaries';

const { t } = DICTIONARIES.en;

describe('DictionaryText', () => {
    it("shows the message in the current locale's language", () => {
        const { container } = render(<DictionaryText messageKey="table.noResults" />);

        expect(container).toHaveTextContent(t('table.noResults'));
    });
});
