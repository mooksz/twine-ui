import type { ReactNode } from 'react';
import { FONT_VARIABLES } from '@/styles/fonts';
import css from './SitePageStyles.module.scss';

type SitePageStylesProps = {
    children: ReactNode;
    docsPage: boolean;
};

/**
 * The site's page under a story: the font variables on <html>, as the root
 * layout sets them, and on a docs page the page background, which Storybook's
 * own docs surface covers otherwise.
 */
export function SitePageStyles(props: Readonly<SitePageStylesProps>) {
    const { children, docsPage } = props;

    document.documentElement.classList.add(...FONT_VARIABLES);

    if (!docsPage) return children;

    return (
        <div className={css['site-page-styles']} data-story-helper="unwrap">
            {children}
        </div>
    );
}
