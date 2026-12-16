import type { Decorator } from '@storybook/nextjs';
import { SitePageStyles } from '../components/site-page-styles/SitePageStyles';

/** Gives every story the site's page; see SitePageStyles. */
export const withSitePageStyles: Decorator = (Story, context) => (
    <SitePageStyles docsPage={context.viewMode === 'docs'}>
        <Story />
    </SitePageStyles>
);
