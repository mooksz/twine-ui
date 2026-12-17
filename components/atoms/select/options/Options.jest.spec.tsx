// Generated from Options.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { Select as BaseSelect } from '@base-ui/react/select';
import { render, screen } from '@testing-library/react';
import type { ComponentProps } from 'react';
import { afterEach, describe, expect, it } from '@jest/globals';
import type { Option } from '../types/options';
import { Options } from './Options';

const OPTIONS = [
    { label: 'Apple', value: 'apple' },
    { label: 'Banana', value: 'banana' },
    { label: 'Cherry', value: 'cherry' },
];

// Two options share a label, told apart by their value.
const DUPLICATE_LABEL_OPTIONS = [
    { label: 'Other', value: 'other-fruit' },
    { label: 'Other', value: 'other-vegetable' },
];

type SelectProps = ComponentProps<typeof Options<Option>> & {
    defaultOpen?: boolean;
    defaultValue?: string | string[];
};

function Select(props: Readonly<SelectProps>) {
    const { defaultOpen = true, defaultValue, multiple, ...optionsProps } = props;

    return (
        <BaseSelect.Root defaultOpen={defaultOpen} multiple={multiple} defaultValue={defaultValue}>
            <BaseSelect.Trigger />
            <BaseSelect.Portal>
                <BaseSelect.Positioner>
                    <BaseSelect.Popup>
                        <BaseSelect.List>
                            <Options multiple={multiple} {...optionsProps} />
                        </BaseSelect.List>
                    </BaseSelect.Popup>
                </BaseSelect.Positioner>
            </BaseSelect.Portal>
        </BaseSelect.Root>
    );
}

describe('Options', () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('renders an option per item, named by its label', async () => {
        render(<Select options={OPTIONS} />);

        const options = await screen.findAllByRole('option');

        expect(options.map(option => option.textContent)).toEqual(['Apple', 'Banana', 'Cherry']);
    });

    it('marks a disabled option disabled', async () => {
        render(<Select options={[{ label: 'Apple', value: 'apple', disabled: true }, ...OPTIONS.slice(1)]} />);

        const appleOption = await screen.findByRole('option', { name: 'Apple' });
        const bananaOption = screen.getByRole('option', { name: 'Banana' });

        expect(appleOption).toHaveAttribute('aria-disabled', 'true');
        expect(bananaOption).not.toHaveAttribute('aria-disabled');
    });

    it('renders every option without a key clash when labels repeat', async () => {
        const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
        render(<Select options={DUPLICATE_LABEL_OPTIONS} />);

        const options = await screen.findAllByRole('option', { name: 'Other' });
        const keyWarnings = consoleError.mock.calls.filter(([message]) => String(message).includes('same key'));

        expect(options).toHaveLength(2);
        expect(keyWarnings).toHaveLength(0);
    });

    it('shows no indicator in a single select', async () => {
        render(<Select options={OPTIONS} defaultValue="apple" />);

        const appleOption = await screen.findByRole('option', { name: 'Apple' });
        const appleOptionContent = appleOption.children;

        expect(appleOption).toHaveAttribute('aria-selected', 'true');
        expect(appleOptionContent).toHaveLength(1);
        expect(appleOptionContent[0]).toHaveTextContent('Apple');
    });

    describe('with multiple', () => {
        it('checks the indicator of every selected option', async () => {
            render(<Select multiple options={OPTIONS} defaultValue={['apple', 'banana']} />);

            const appleOption = await screen.findByRole('option', { name: 'Apple' });
            const bananaOption = screen.getByRole('option', { name: 'Banana' });
            const cherryOption = screen.getByRole('option', { name: 'Cherry' });
            // The indicator is decorative (aria-hidden), so it's reached through its option.
            const appleIndicator = appleOption.firstElementChild;
            const bananaIndicator = bananaOption.firstElementChild;
            const cherryIndicator = cherryOption.firstElementChild;

            expect(appleOption).toHaveAttribute('aria-selected', 'true');
            expect(bananaOption).toHaveAttribute('aria-selected', 'true');
            expect(cherryOption).toHaveAttribute('aria-selected', 'false');
            expect(appleIndicator).toHaveAttribute('data-selected');
            expect(bananaIndicator).toHaveAttribute('data-selected');
            // An unselected option keeps its (empty) indicator, not just its text.
            expect(cherryIndicator).toHaveAttribute('aria-hidden', 'true');
            expect(cherryIndicator).not.toHaveAttribute('data-selected');
        });

        it('renders custom option content next to the indicator', async () => {
            render(
                <Select
                    multiple
                    options={OPTIONS}
                    defaultValue={['apple']}
                    optionsRender={option => <strong>{option.label} — popular</strong>}
                />,
            );

            const appleOption = await screen.findByRole('option', { name: 'Apple — popular' });
            const [appleIndicator, appleContent] = appleOption.children;

            expect(appleIndicator).toHaveAttribute('data-selected');
            expect(appleContent).toHaveTextContent('Apple — popular');
        });
    });
});
