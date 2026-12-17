/**
 * Removes Storybook's own helpers from a story's HTML, so the HTML panel shows
 * only the markup of the component the story is about. A helper marks its
 * element with `data-story-helper`:
 * - `omit`: the element goes, with everything in it (an explanation, a caption).
 * - `unwrap`: the element goes, and what's inside it stays (a box, a group).
 */
export function stripStoryHelpers(html: string) {
    const template = document.createElement('template');
    template.innerHTML = html;

    for (const element of template.content.querySelectorAll('[data-story-helper="omit"]')) {
        element.remove();
    }

    for (const element of template.content.querySelectorAll('[data-story-helper="unwrap"]')) {
        element.replaceWith(...element.childNodes);
    }

    return template.innerHTML;
}
