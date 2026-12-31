import type { ComponentProps, MouseEvent } from 'react';

type CalendarDropdownProps = ComponentProps<'select'>;

// The native <select> behind the calendar's month and year dropdowns.
export function CalendarDropdown(props: Readonly<CalendarDropdownProps>) {
    const { onMouseDown, ...rest } = props;

    /**
     * The browser's own list swallows the mouse's release, so Base UI's Popover thinks the press goes on and
     * ignores the next click outside. This sends the missing pointerup.
     */
    function onMouseDownDropdown(event: MouseEvent<HTMLSelectElement>) {
        event.currentTarget.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
        onMouseDown?.(event);
    }

    return <select onMouseDown={onMouseDownDropdown} {...rest} />;
}
