'use client';

import { Select as BaseSelect } from '@base-ui/react/select';
import css from './Select.module.scss';
import { type ReactElement, type ReactNode, useId, useRef, useState } from 'react';
import { clsx } from 'clsx';
import { Chevron } from '../chevron/Chevron';
import { ClearButton } from '../clear-button/ClearButton';
import { useDictionary } from '@/hooks/use-dictionary/use-dictionary';
import { useLocale } from '@/hooks/use-locale/use-locale';
import { useMergeRefs } from '@/hooks/use-merge-refs/use-merge-refs';
import { useStopOwnPress } from '@/hooks/use-stop-own-press/use-stop-own-press';
import { resolveStateClassName } from '@/utils/resolve-state-class-name';
import { GroupedOptions } from './grouped-options/GroupedOptions';
import { Options } from './options/Options';
import type { GroupOptions, Option } from './types/options';
import type { OmitStrict } from '@/types/omit-strict';

// What onValueChange reports: an array with multiple (empty when nothing is chosen), otherwise one value or null.
type SelectValue<Value, Multiple extends boolean | undefined> = Multiple extends true ? Value[] : Value | null;

/**
 * Base UI's onValueChange is replaced: its eventDetails argument is required, but the X clears the value outside
 * Base UI, without an event to pass. Ours reports only the value.
 */
type SelectBaseUIProps<Value, Multiple extends boolean | undefined = false> = OmitStrict<
    Omit<BaseSelect.Root.Props<Value, Multiple>, 'onValueChange'>,
    'children' | 'inputRef' | 'items'
> &
    OmitStrict<
        Omit<BaseSelect.Trigger.Props, keyof BaseSelect.Root.Props<Value>>,
        'nativeButton' | 'render' | 'role' | 'tabIndex' | 'type'
    >;

type SelectCountLabelState = { count: number };

type SelectProps<TOption extends Option, Value, Multiple extends boolean | undefined = false> = SelectBaseUIProps<
    Value,
    Multiple
> & {
    options: TOption[] | GroupOptions<TOption>[];
    noOptionsText?: string;
    optionsRender?: (item: TOption) => ReactNode;
    placeholder?: string;
    icon?: ReactElement;
    // Only for multiple: shows "3 options" instead of the list. Ignored without multiple.
    showCount?: boolean;
    // The text for showCount ("3 options" from the dictionary by default). Ignored without multiple.
    countLabel?: (state: SelectCountLabelState) => string;
    /**
     * Shows the X once something is chosen. With false, a multiple Select also can't deselect its last option.
     * By default Base UI's single select does not deselect its value when clicking it again.
     */
    clearable?: boolean;
    onValueChange?: (value: SelectValue<Value, Multiple>) => void;
};

export function Select<TOption extends Option, Value, Multiple extends boolean | undefined = false>(
    props: Readonly<SelectProps<TOption, Value, Multiple>>,
) {
    const { t } = useDictionary();
    const {
        ref,
        placeholder = t('select.placeholder'),
        options,
        className,
        optionsRender,
        noOptionsText = t('select.noOptions'),
        multiple,
        icon,
        showCount,
        countLabel = ({ count }) =>
            count === 1 ? t('select.countLabel.singular', { count }) : t('select.countLabel.plural', { count }),
        clearable = true,
        value,
        defaultValue,
        onValueChange,
        disabled,
        readOnly,
        open,
        defaultOpen,
        onOpenChange,
        onOpenChangeComplete,
        actionsRef,
        autoComplete,
        form,
        highlightItemOnHover,
        id,
        isItemEqualToValue,
        itemToStringLabel,
        itemToStringValue,
        modal,
        name,
        required,
        onBlur,
        ...rest
    } = props;
    // multiple is a runtime boolean, so TypeScript can't link it to the Multiple type: hence the cast.
    const emptyValue = (multiple ? [] : null) as SelectValue<Value, Multiple>;
    // The Select keeps its own value too, so the X can empty an uncontrolled Select (Base UI has no clear action).
    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue ?? emptyValue);
    /**
     * Only value decides who keeps the value, as with React's inputs and Base UI, so adding onValueChange never changes
     * behaviour. undefined: the Select is uncontrolled. null: the parent controls it and nothing is chosen, so a
     * parent can clear a controlled Select (with undefined it would fall back to its own value and keep the old
     * choice).
     */
    const selectedValue = value === undefined ? uncontrolledValue : value;
    const hasValue = Array.isArray(selectedValue) ? selectedValue.length > 0 : selectedValue != null;
    const noOptionsTextId = useId();
    const triggerRef = useRef<HTMLButtonElement>(null);
    const mergedTriggerRef = useMergeRefs(triggerRef, ref);
    const popupRef = useRef<HTMLDivElement>(null);
    /**
     * The disabled trigger has pointer-events: none, so its text can still be selected and copied. But a click then goes
     * through it to the element around it, and a clickable parent, like a card, would react. This stops that click.
     */
    const controlRef = useStopOwnPress<HTMLDivElement>();
    const isEditable = !disabled && !readOnly;
    const [openState, setOpenState] = useState(defaultOpen ?? false);

    // Without this, a Select that closed because it was disabled would open again once it's enabled.
    if (openState && !isEditable) setOpenState(false);

    const isGroupedOptions = options[0] && 'options' in options[0];

    // A group without options would show a bare label, so it isn't rendered.
    const groups = isGroupedOptions
        ? (options as GroupOptions<TOption>[]).filter(group => group.options.length > 0)
        : [];

    const items = isGroupedOptions ? groups.flatMap(group => group.options) : (options as TOption[]);
    const hasOptions = items.length > 0;
    /**
     * Opening moves focus to the popup, so with nothing to pick the popup itself is named after the noOptionsText.
     * Base UI renders it as role="presentation", which can't have a name; a group can.
     */
    const popupNameProps = hasOptions ? {} : { role: 'group', 'aria-labelledby': noOptionsTextId };

    const locale = useLocale();

    function renderMultipleValue(selectedValues: Value[]) {
        if (selectedValues.length === 0) return placeholder;

        if (showCount) return countLabel({ count: selectedValues.length });

        // Option values are strings and Value is generic, so .some() over .includes() which would need a cast.
        const labels = items
            .filter(item => selectedValues.some(selectedValue => selectedValue === item.value)) // NOSONAR
            .map(item => item.label);

        return new Intl.ListFormat(locale, { type: 'conjunction' }).format(labels);
    }

    const showClearButton = clearable && hasValue && isEditable;

    function onSelectValue(nextValue: SelectValue<Value, Multiple>, eventDetails: BaseSelect.Root.ChangeEventDetails) {
        // Not clearable: deselecting the last option of a multiple Select is undone before it happens.
        if (!clearable && Array.isArray(nextValue) && nextValue.length === 0) {
            eventDetails.cancel();
            return;
        }

        setUncontrolledValue(nextValue);
        onValueChange?.(nextValue);
    }

    function onOpenChangeSelect(open: boolean, eventDetails: BaseSelect.Root.OpenChangeEventDetails) {
        if (open && readOnly) {
            eventDetails.cancel();
            return;
        }

        onOpenChange?.(open, eventDetails);

        if (!eventDetails.isCanceled) setOpenState(open);
    }

    // The X disappears once the value is empty, so focus goes back to the trigger instead of getting lost.
    function onClickClearButton() {
        setUncontrolledValue(emptyValue);
        onValueChange?.(emptyValue);
        triggerRef.current?.focus();
    }

    return (
        <BaseSelect.Root<Value, Multiple>
            items={items}
            multiple={multiple}
            /*
             * Either the controlled or uncontrolled value, but Base UI types it as readonly Value[] | Value,
             * which TypeScript can't match to SelectValue for a generic Value.
             */
            value={selectedValue as BaseSelect.Root.Props<Value, Multiple>['value']}
            onValueChange={onSelectValue}
            disabled={disabled}
            readOnly={readOnly}
            open={(open ?? openState) && isEditable}
            onOpenChange={onOpenChangeSelect}
            onOpenChangeComplete={onOpenChangeComplete}
            actionsRef={actionsRef}
            autoComplete={autoComplete}
            form={form}
            highlightItemOnHover={highlightItemOnHover}
            id={id}
            isItemEqualToValue={isItemEqualToValue}
            itemToStringLabel={itemToStringLabel}
            itemToStringValue={itemToStringValue}
            modal={modal}
            name={name}
            required={required}
        >
            <div ref={controlRef} className={css.control}>
                <BaseSelect.Trigger
                    ref={mergedTriggerRef}
                    onBlur={event => {
                        // Focus moving into the popup isn't leaving the Select.
                        if (!popupRef.current?.contains(event.relatedTarget)) onBlur?.(event);
                    }}
                    className={state =>
                        clsx(
                            css.select,
                            showClearButton && !state.disabled && css['has-clear-button'],
                            resolveStateClassName({ className, state }),
                        )
                    }
                    // Only the trigger knows whether its FormField is disabled, so the X is rendered with it.
                    render={(triggerProps, state) => (
                        <>
                            <button {...triggerProps} />
                            {showClearButton && !state.disabled && (
                                <ClearButton onClick={onClickClearButton} className={css['clear-button']} />
                            )}
                        </>
                    )}
                    {...rest}
                >
                    {icon && (
                        <span className={css.icon} aria-hidden="true">
                            {icon}
                        </span>
                    )}
                    <BaseSelect.Value className={css.value} placeholder={placeholder}>
                        {multiple ? renderMultipleValue : undefined}
                    </BaseSelect.Value>
                    <BaseSelect.Icon
                        className={css['chevron-icon']}
                        render={(iconProps, state) => (
                            <span {...iconProps}>
                                <Chevron orientation={state.open ? 'up' : 'down'} className={css.chevron} />
                            </span>
                        )}
                    />
                </BaseSelect.Trigger>
            </div>

            <BaseSelect.Portal>
                <BaseSelect.Positioner
                    side="bottom"
                    className={css.positioner}
                    sideOffset={6}
                    align="center"
                    alignOffset={0}
                    alignItemWithTrigger={false}
                >
                    <BaseSelect.Popup ref={popupRef} className={css.popup} finalFocus {...popupNameProps}>
                        <BaseSelect.List className={css.list}>
                            {/* Normal list of items */}
                            {!isGroupedOptions && (
                                <Options
                                    options={options as TOption[]}
                                    optionsRender={optionsRender}
                                    multiple={multiple}
                                />
                            )}

                            {/* Grouped list */}
                            {isGroupedOptions && (
                                <GroupedOptions groups={groups} optionsRender={optionsRender} multiple={multiple} />
                            )}
                        </BaseSelect.List>

                        {/* No options, grouped or not */}
                        {!hasOptions && (
                            <div id={noOptionsTextId} className={css['no-options']}>
                                {noOptionsText}
                            </div>
                        )}
                    </BaseSelect.Popup>
                </BaseSelect.Positioner>
            </BaseSelect.Portal>
        </BaseSelect.Root>
    );
}
