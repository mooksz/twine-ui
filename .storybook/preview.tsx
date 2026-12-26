import '@/styles/layers.css';
import type { Preview } from '@storybook/nextjs';
import { Controls, Primary, Stories, Subtitle, Title, useOf } from '@storybook/addon-docs/blocks';
import { themes } from 'storybook/theming';
import { ComponentNeeds } from './components/component-needs/ComponentNeeds';
import { withSitePageStyles } from './decorators/with-site-page-styles';
import { stripStoryHelpers } from './utils/strip-story-helpers';
import '@/styles/reset.css';
import '@/styles/variables.css';
import '@/styles/theme.css';
import '@/styles/utilities.css';
import './styles/docs.css';

/** Every docs page made from stories. */
function DocsPage() {
    const { preparedMeta } = useOf('meta', ['meta']);

    return (
        <>
            <Title />
            <Subtitle />
            <Primary />
            <Controls />
            <Stories includePrimary={false} />
            <ComponentNeeds title={preparedMeta.title} />
        </>
    );
}

const preview: Preview = {
    tags: ['autodocs'],
    decorators: [withSitePageStyles],
    parameters: {
        layout: 'padded',
        options: {
            storySort: {
                order: [
                    'Docs',
                    ['Introduction', 'Tiers', 'Forms', 'Accessibility', 'Writing stories', 'Testing'],
                    'Foundations',
                    ['Colors', 'Typography', 'Spacing & Breakpoints', 'Scrollbar'],
                    'Atoms',
                    'Molecules',
                    'Organisms',
                    'Providers',
                    'Internals',
                ],
            },
        },
        /**
         * The toolbar's viewports: one per breakpoint in styles/_breakpoints.scss,
         * plus a phone, to check a story at each layout.
         */
        viewport: {
            options: {
                phone: { name: 'Phone', styles: { width: '375px', height: '740px' } },
                phablet: { name: 'Phablet (576px)', styles: { width: '576px', height: '900px' } },
                tablet: { name: 'Tablet (768px)', styles: { width: '768px', height: '1024px' } },
                laptop: { name: 'Laptop (992px)', styles: { width: '992px', height: '800px' } },
                desktop: { name: 'Desktop (1200px)', styles: { width: '1200px', height: '900px' } },
            },
        },
        // Base UI's own invisible elements, which keep the focus inside an open popup: axe takes them for a mistake.
        a11y: { context: { exclude: ['[data-base-ui-focus-guard]'] } },
        /** The HTML panel shows the component's markup, without Storybook's own helpers; see stripStoryHelpers. */
        html: {
            transform: stripStoryHelpers,
            removeEmptyComments: true,
        },
        docs: {
            theme: themes.light,
            codePanel: true,
            page: DocsPage,
        },
    },
};

export default preview;
