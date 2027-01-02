'use client';

import { clsx } from 'clsx';
import { ArrowRight } from 'lucide-react';
import { useId } from 'react';
import { useDictionary } from '@/hooks/use-dictionary/use-dictionary';
import { Link } from '../../../../link/Link';
import type { TableRowActionLinkAttributes } from '../../../types/table-row-action-config';
import css from './RowActionLink.module.scss';

type RowActionLinkProps = {
    label?: string;
    /** The ids of the elements that name the row. */
    rowNameIds: string;
    attributes: TableRowActionLinkAttributes;
};

export function RowActionLink(props: Readonly<RowActionLinkProps>) {
    const { t } = useDictionary();
    const { label = t('table.view'), rowNameIds, attributes } = props;
    const linkId = useId();
    const { id = linkId, className, ...linkAttributes } = attributes;

    return (
        <Link
            id={id}
            variant="tertiary"
            iconOnly
            icon={<ArrowRight />}
            className={clsx(css.action, className)}
            data-row-action
            aria-label={label}
            // Its own id stands for its aria-label, so the name is the label plus the row's name.
            aria-labelledby={`${id} ${rowNameIds}`}
            {...linkAttributes}
        />
    );
}
