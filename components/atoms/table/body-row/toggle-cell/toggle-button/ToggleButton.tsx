'use client';

import { clsx } from 'clsx';
import { useId } from 'react';
import { useContextOrDie } from '@/hooks/use-context-or-die/use-context-or-die';
import { Button } from '../../../../button/Button';
import { Chevron } from '../../../../chevron/Chevron';
import { OpenRowsContext } from '../../../open-rows-provider/open-rows-context';
import type { TableToggleButtonAttributes } from '../../../types/table-collapsible-row-config';
import css from './ToggleButton.module.scss';

type ToggleButtonProps = {
    rowKey: string;
    label: string;
    /** The ids of the elements that name the row. */
    rowNameIds: string;
    contentRowId: string;
    attributes?: TableToggleButtonAttributes;
    onToggle?: (open: boolean) => void;
};

export function ToggleButton(props: Readonly<ToggleButtonProps>) {
    const { rowKey, label, rowNameIds, contentRowId, attributes, onToggle } = props;
    const toggleId = useId();
    const { id = toggleId, className, ...buttonAttributes } = attributes ?? {};
    const { openRowKeys, toggleRow } = useContextOrDie(OpenRowsContext);

    const isOpen = openRowKeys.includes(rowKey);

    function onClickToggleButton() {
        toggleRow(rowKey);
        onToggle?.(!isOpen);
    }

    return (
        <Button
            id={id}
            variant="tertiary"
            iconOnly
            icon={<Chevron orientation={isOpen ? 'up' : 'down'} className={css.chevron} />}
            className={clsx(css.button, className)}
            aria-label={label}
            // Its own id stands for its aria-label, so the name is the label plus the row's name.
            aria-labelledby={`${id} ${rowNameIds}`}
            aria-expanded={isOpen}
            aria-controls={contentRowId}
            onClick={onClickToggleButton}
            {...buttonAttributes}
        />
    );
}
