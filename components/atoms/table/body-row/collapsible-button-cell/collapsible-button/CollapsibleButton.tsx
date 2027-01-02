'use client';

import { clsx } from 'clsx';
import { useId } from 'react';
import { useDictionary } from '@/hooks/use-dictionary/use-dictionary';
import { useContextOrDie } from '@/hooks/use-context-or-die/use-context-or-die';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import { Button } from '../../../../button/Button';
import { Chevron } from '../../../../chevron/Chevron';
import { CollapsibleRowsContext } from '../../../collapsible-rows-provider/collapsible-rows-context';
import type { TableCollapsibleButtonAttributes } from '../../../types/table-collapsible-row-config';
import css from './CollapsibleButton.module.scss';

type CollapsibleButtonProps = {
    rowKey: string;
    label?: string;
    /** The ids of the elements that name the row. */
    rowNameIds: string;
    collapsibleRowId: string;
    attributes?: TableCollapsibleButtonAttributes;
    onToggle?: (open: boolean) => void;
};

export function CollapsibleButton(props: Readonly<CollapsibleButtonProps>) {
    const { t } = useDictionary();
    const { rowKey, label = t('table.moreInfoAbout'), rowNameIds, collapsibleRowId, attributes, onToggle } = props;
    const buttonId = useId();
    const { id = buttonId, className, ...buttonAttributes } = attributes ?? {};
    const { openRowKeys, toggleRow } = useContextOrDie(CollapsibleRowsContext);

    const isOpen = openRowKeys.includes(rowKey);

    function onClickCollapsibleButton() {
        toggleRow(rowKey);
        onToggle?.(!isOpen);
    }

    return (
        <Button
            id={id}
            variant="tertiary"
            iconOnly
            icon={<Chevron orientation={isOpen ? 'up' : 'down'} className={css.chevron} />}
            className={state => clsx(css.button, resolveStateClassName({ className, state }))}
            aria-label={label}
            // Its own id stands for its aria-label, so the name is the label plus the row's name.
            aria-labelledby={`${id} ${rowNameIds}`}
            aria-expanded={isOpen}
            aria-controls={collapsibleRowId}
            onClick={onClickCollapsibleButton}
            {...buttonAttributes}
        />
    );
}
