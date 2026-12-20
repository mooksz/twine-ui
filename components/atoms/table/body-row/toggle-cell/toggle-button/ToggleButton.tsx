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
    const { className, ...buttonAttributes } = attributes ?? {};
    const { openRowKeys, toggleRow } = useContextOrDie(OpenRowsContext);
    const labelId = useId();

    const isOpen = openRowKeys.includes(rowKey);

    function onClickToggleButton() {
        toggleRow(rowKey);
        onToggle?.(!isOpen);
    }

    return (
        <Button
            variant="unstyled"
            className={clsx(css.button, className)}
            aria-labelledby={`${labelId} ${rowNameIds}`}
            aria-expanded={isOpen}
            aria-controls={contentRowId}
            onClick={onClickToggleButton}
            {...buttonAttributes}
        >
            <span id={labelId} className="sr-only">
                {label}
            </span>
            <Chevron orientation={isOpen ? 'up' : 'down'} />
        </Button>
    );
}
