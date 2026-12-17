import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ColumnBox } from './ColumnBox';
import css from './ColumnBox.module.scss';

describe('ColumnBox', () => {
    it('shows its content in a visible box', () => {
        render(<ColumnBox>span 6</ColumnBox>);

        const box = screen.getByText('span 6');

        expect(box).toHaveClass(css['column-box']);
    });
});
