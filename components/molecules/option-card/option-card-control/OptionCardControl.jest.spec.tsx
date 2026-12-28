// Generated from OptionCardControl.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { Field } from '@base-ui/react/field';
import { RadioGroup } from '@base-ui/react/radio-group';
import { render, screen } from '@testing-library/react';
import checkboxMarkerCss from '@/components/atoms/checkbox-marker/CheckboxMarker.module.scss';
import radioMarkerCss from '@/components/atoms/radio-marker/RadioMarker.module.scss';
import { OptionCardControl } from './OptionCardControl';

describe('OptionCardControl', () => {
    it('is a checkbox by default, with its props passed on', () => {
        render(
            <Field.Root>
                <OptionCardControl className="extra" aria-label="Gift wrap" defaultChecked />
            </Field.Root>,
        );

        const checkbox = screen.getByRole('checkbox');

        expect(checkbox).toBeChecked();
        expect(checkbox).toHaveAccessibleName('Gift wrap');
        expect(checkbox).toHaveClass(checkboxMarkerCss.marker, 'extra');
    });

    it('is a radio with type "radio", with its props passed on but not its type', () => {
        render(
            <Field.Root>
                <RadioGroup defaultValue="gift-wrap">
                    <OptionCardControl type="radio" className="extra" value="gift-wrap" aria-label="Gift wrap" />
                </RadioGroup>
            </Field.Root>,
        );

        const radio = screen.getByRole('radio');

        expect(radio).toBeChecked();
        expect(radio).toHaveAccessibleName('Gift wrap');
        expect(radio).toHaveClass(radioMarkerCss.marker, 'extra');
        expect(radio).not.toHaveAttribute('type');
    });
});
