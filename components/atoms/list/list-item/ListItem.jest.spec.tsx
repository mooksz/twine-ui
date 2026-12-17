// Generated from ListItem.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from '@jest/globals';
import { ListItem } from './ListItem';
import css from './ListItem.module.scss';

describe('ListItem', () => {
    it('renders a list item', () => {
        render(
            <ul>
                <ListItem>First item</ListItem>
            </ul>,
        );

        const item = screen.getByRole('listitem');

        expect(item.tagName).toBe('LI');
    });

    it('takes the list item look', () => {
        render(
            <ul>
                <ListItem>First item</ListItem>
            </ul>,
        );

        const item = screen.getByRole('listitem');

        expect(item).toHaveClass(css['list-item']);
    });

    it('passes its children through', () => {
        render(
            <ul>
                <ListItem>
                    Read the <a href="/guide">guide</a> first
                </ListItem>
            </ul>,
        );

        const item = screen.getByRole('listitem');
        const link = screen.getByRole('link', { name: 'guide' });

        expect(item).toHaveTextContent('Read the guide first');
        expect(item).toContainElement(link);
    });

    it('passes its props on to the element', () => {
        render(
            <ul>
                <ListItem id="first" className="extra">
                    First item
                </ListItem>
            </ul>,
        );

        const item = screen.getByRole('listitem');

        expect(item).toHaveAttribute('id', 'first');
        expect(item).toHaveClass(css['list-item'], 'extra');
    });
});
