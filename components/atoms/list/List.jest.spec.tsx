// Generated from List.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { runAxe } from '@/utils/run-axe';
import { List } from './List';
import css from './List.module.scss';
import { ListItem } from './list-item/ListItem';

describe('List', () => {
    it('renders an unordered list by default', () => {
        render(
            <List aria-label="Features">
                <ListItem>First item</ListItem>
                <ListItem>Second item</ListItem>
            </List>,
        );

        const list = screen.getByRole('list', { name: 'Features' });

        expect(list.tagName).toBe('UL');
    });

    it('takes the unordered look by default', () => {
        render(
            <List aria-label="Features">
                <ListItem>First item</ListItem>
                <ListItem>Second item</ListItem>
            </List>,
        );

        const list = screen.getByRole('list', { name: 'Features' });

        expect(list).toHaveClass(css.unordered);
    });

    it('renders an ordered list when ordered', () => {
        render(
            <List ordered aria-label="Steps">
                <ListItem>First step</ListItem>
                <ListItem>Second step</ListItem>
            </List>,
        );

        const list = screen.getByRole('list', { name: 'Steps' });

        expect(list.tagName).toBe('OL');
    });

    it('takes the ordered look when ordered', () => {
        render(
            <List ordered aria-label="Steps">
                <ListItem>First step</ListItem>
                <ListItem>Second step</ListItem>
            </List>,
        );

        const list = screen.getByRole('list', { name: 'Steps' });

        expect(list).toHaveClass(css.ordered);
    });

    it('renders an unordered list with the check marker', () => {
        render(
            <List marker="check" aria-label="Features">
                <ListItem>First item</ListItem>
                <ListItem>Second item</ListItem>
            </List>,
        );

        const list = screen.getByRole('list', { name: 'Features' });

        expect(list.tagName).toBe('UL');
    });

    it('takes the check look with the check marker', () => {
        render(
            <List marker="check" aria-label="Features">
                <ListItem>First item</ListItem>
                <ListItem>Second item</ListItem>
            </List>,
        );

        const list = screen.getByRole('list', { name: 'Features' });

        expect(list).toHaveClass(css.unordered, css.check);
    });

    it('keeps the list role with the check marker', () => {
        render(
            <List marker="check" aria-label="Features">
                <ListItem>First item</ListItem>
            </List>,
        );

        const list = screen.getByRole('list', { name: 'Features' });

        expect(list).toHaveAttribute('role', 'list');
    });

    it('shows a check icon, hidden from screen readers, before each item with the check marker', () => {
        render(
            <List marker="check" aria-label="Features">
                <ListItem>First item</ListItem>
                <ListItem>Second item</ListItem>
            </List>,
        );

        const firstItem = screen.getByText('First item');
        const secondItem = screen.getByText('Second item');
        const firstIcon = firstItem.firstElementChild;
        const secondIcon = secondItem.firstElementChild;

        expect(firstIcon).toHaveClass('lucide-check');
        expect(firstIcon).toHaveAttribute('aria-hidden', 'true');
        expect(secondIcon).toHaveClass('lucide-check');
        expect(secondIcon).toHaveAttribute('aria-hidden', 'true');
    });

    it('shows no check icon in a list nested in a list with the check marker', () => {
        render(
            <List marker="check" aria-label="Features">
                <ListItem>
                    First item
                    <List aria-label="Details">
                        <ListItem>Nested item</ListItem>
                    </List>
                </ListItem>
            </List>,
        );

        const nestedItem = screen.getByText('Nested item');
        const nestedIcon = nestedItem.firstElementChild;

        expect(nestedIcon).toBeNull();
    });

    it('shows no check icon in an ordered list nested in a list with the check marker', () => {
        render(
            <List marker="check" aria-label="Features">
                <ListItem>
                    First item
                    <List ordered aria-label="Steps">
                        <ListItem>Nested step</ListItem>
                    </List>
                </ListItem>
            </List>,
        );

        const nestedStep = screen.getByText('Nested step');
        const nestedIcon = nestedStep.firstElementChild;

        expect(nestedIcon).toBeNull();
    });

    it('loses its bottom margin with noMarginBottom', () => {
        render(
            <List aria-label="Features" noMarginBottom>
                <ListItem>First item</ListItem>
            </List>,
        );

        const list = screen.getByRole('list', { name: 'Features' });

        expect(list).toHaveClass(css['no-margin-bottom']);
    });

    it('loses its bottom margin with noMarginBottom when ordered', () => {
        render(
            <List ordered aria-label="Steps" noMarginBottom>
                <ListItem>First step</ListItem>
            </List>,
        );

        const list = screen.getByRole('list', { name: 'Steps' });

        expect(list).toHaveClass(css['no-margin-bottom']);
    });

    it('passes its props on to the element', () => {
        render(
            <List id="features" className="extra" aria-label="Features">
                <ListItem>First item</ListItem>
            </List>,
        );

        const list = screen.getByRole('list', { name: 'Features' });

        expect(list).toHaveAttribute('id', 'features');
        expect(list).toHaveClass(css.list, 'extra');
    });

    it('passes the ordered list props on to the ordered element', () => {
        render(
            <List ordered start={3} aria-label="Steps">
                <ListItem>Third step</ListItem>
            </List>,
        );

        const list = screen.getByRole('list', { name: 'Steps' });

        expect(list).toHaveAttribute('start', '3');
    });

    it('passes its ref on to the unordered element', () => {
        const ref = createRef<HTMLUListElement>();

        render(
            <List ref={ref} aria-label="Features">
                <ListItem>First item</ListItem>
            </List>,
        );

        const list = screen.getByRole('list', { name: 'Features' });

        expect(ref.current).toBe(list);
    });

    it('passes its ref on to the ordered element', () => {
        const ref = createRef<HTMLOListElement>();

        render(
            <List ordered ref={ref} aria-label="Steps">
                <ListItem>First step</ListItem>
            </List>,
        );

        const list = screen.getByRole('list', { name: 'Steps' });

        expect(ref.current).toBe(list);
    });

    it('has no accessibility violations', async () => {
        render(
            <List aria-label="Features">
                <ListItem>First item</ListItem>
                <ListItem>Second item</ListItem>
            </List>,
        );

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
