import type { ComponentProps, ReactNode } from 'react';
import css from './Label.module.scss';
import { clsx } from 'clsx';
import { dictionary } from '@/dictionary/dictionary';
import type { WithoutStyle } from '@/types/without-style';

type FieldsetLabelProps = WithoutStyle<ComponentProps<'div'>> & {
    asFieldsetLabel: true;
};

type FormLabelProps = WithoutStyle<ComponentProps<'label'>> & {
    asFieldsetLabel?: false;
};

type LabelElementProps = FieldsetLabelProps | FormLabelProps;

type LabelProps = {
    children: ReactNode;
    required?: boolean;
    hideOptionalMarker?: boolean;
    readOnly?: boolean;
} & LabelElementProps;

export function Label(props: Readonly<LabelProps>) {
    const optionalMarker = !props.required && !props.hideOptionalMarker && (
        <span className={css['optional-marker']}>({dictionary('label.optional')})</span>
    );

    if (props.asFieldsetLabel) {
        const { children, required, hideOptionalMarker, readOnly, asFieldsetLabel, className, ...rest } = props;

        return (
            <div className={clsx(css.label, readOnly && css['read-only'], className)} {...rest}>
                {children} {optionalMarker}
            </div>
        );
    }

    const { children, required, hideOptionalMarker, readOnly, asFieldsetLabel, className, ...rest } = props;

    return (
        <label className={clsx(css.label, readOnly && css['read-only'], className)} {...rest}>
            {children} {optionalMarker}
        </label>
    );
}
