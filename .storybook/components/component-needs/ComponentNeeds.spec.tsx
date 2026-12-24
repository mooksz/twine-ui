import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ComponentNeeds } from './ComponentNeeds';

vi.mock('../../consts/component-needs', () => ({
    COMPONENT_NEEDS: {
        'Atoms/Card': [
            { label: 'Components', paths: ['components/atoms/heading/', 'components/atoms/text/'] },
            { label: 'Types', paths: ['types/button.ts'] },
        ],
        'Atoms/Chevron': [],
    },
}));

describe('ComponentNeeds', () => {
    it('lists what the component needs, a line per kind', () => {
        render(<ComponentNeeds title="Atoms/Card" />);

        const heading = screen.getByRole('heading', { level: 2, name: 'Needs' });
        const [components, types] = screen.getAllByRole('listitem');

        expect(heading).toBeInTheDocument();
        expect(components).toHaveTextContent('Components: components/atoms/heading/, components/atoms/text/');
        expect(types).toHaveTextContent('Types: types/button.ts');
    });

    it("shows the component's list on a page below it", () => {
        render(<ComponentNeeds title="Atoms/Card/Clickable" />);

        const kinds = screen.getAllByRole('listitem');

        expect(kinds).toHaveLength(2);
    });

    it('says so when the component needs nothing else', () => {
        render(<ComponentNeeds title="Atoms/Chevron" />);

        const text = screen.getByText('Only its own directory, and the base every component needs.');
        const list = screen.queryByRole('list');

        expect(text).toBeInTheDocument();
        expect(list).not.toBeInTheDocument();
    });

    it("renders nothing on a page that isn't a component's", () => {
        const { container } = render(<ComponentNeeds title="Foundations/Colors" />);

        expect(container).toBeEmptyDOMElement();
    });
});
