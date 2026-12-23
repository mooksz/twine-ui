'use client';

import { clsx } from 'clsx';
import { ArrowRight } from 'lucide-react';
import { useId } from 'react';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import { Button } from '../../../../button/Button';
import type { TableRowActionButtonAttributes } from '../../../types/table-row-action-config';
import css from './RowActionButton.module.scss';

type RowActionButtonProps = {
    label: string;
    /** The ids of the elements that name the row. */
    rowNameIds: string;
    attributes: TableRowActionButtonAttributes;
};

export function RowActionButton(props: Readonly<RowActionButtonProps>) {
    const { label, rowNameIds, attributes } = props;
    const buttonId = useId();
    const { id = buttonId, className, ...buttonAttributes } = attributes;

    return (
        <Button
            id={id}
            variant="tertiary"
            iconOnly
            icon={<ArrowRight />}
            className={state => clsx(css.action, resolveStateClassName({ className, state }))}
            data-row-action
            aria-label={label}
            // Its own id stands for its aria-label, so the name is the label plus the row's name.
            aria-labelledby={`${id} ${rowNameIds}`}
            {...buttonAttributes}
        />
    );
}
