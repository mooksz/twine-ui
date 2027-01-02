import type { StorybookConfig } from '@storybook/nextjs';

const config: StorybookConfig = {
    stories: [
        '../docs/storybook/**/*.mdx',
        '../components/atoms/**/*.stories.tsx',
        '../components/molecules/**/*.stories.tsx',
        '../features/*/components/**/*.stories.tsx',
        '../styles/**/*.stories.tsx',
    ],
    storySorts: [
        {
            order: [
                'Docs',
                ['Introduction', 'Tiers', 'Forms', 'Accessibility', 'Localization', 'Writing stories', 'Testing'],
                'Foundations',
                ['Colors', 'Typography', 'Spacing & Breakpoints', 'Scrollbar'],
                'Atoms',
                'Molecules',
                'Organisms',
                'Providers',
                'Hooks',
                'Internals',
            ],
        },
    ],
    addons: [
        '@storybook/addon-docs',
        '@storybook/addon-a11y',
        'storybook-addon-pseudo-states',
        '@whitespace/storybook-addon-html',
    ],
    /**
     * Link needs the site's own URL to tell internal from external links. A
     * .env.local or the shell can set it; otherwise Storybook uses the local
     * dev server's, as .env.example does.
     */
    env: config => ({
        ...config,
        NEXT_PUBLIC_SITE_URL: config?.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
    }),
    // The new docgen has no propFilter, so it also lists the props a component doesn't take.
    features: { docgenServer: false },
    typescript: {
        reactDocgen: 'react-docgen-typescript',
        reactDocgenTypescriptOptions: {
            /*
             * Storybook sets these two itself, but not anymore once we add our own options.
             * They show a prop's choices, like "sm" | "md".
             */
            shouldExtractLiteralValuesFromEnum: true,
            shouldRemoveUndefinedFromOptional: true,
            /*
             * Leaves out the HTML props typed by React and Next,
             * and the props a component doesn't take: OmitStrict types those as undefined.
             */
            propFilter: ({ parent, type }) =>
                !/node_modules\/(@types\/react|next)\//.test(parent?.fileName ?? '') && type.name !== 'undefined',
        },
    },
    /**
     * Fixes for stories in their own frame on a docs page (inline: false):
     * - Loading: each frame would open its own connection to the dev server for code changes,
     *   and the browser allows only six, so later stories never load. A frame shares the
     *   docs page's connection instead.
     * - Scrolling: an open dialog takes focus, and the browser scrolls the docs page to it.
     *   In a frame, focus doesn't scroll.
     */
    previewHead: head => `
        ${head}

        <script>
            // frameElement: the <iframe> this page renders in, named iframe--<story id> on a docs page.
            if (window.frameElement?.id.startsWith('iframe--')) {
                // __whmEventSourceWrapper: webpack's hot reload client reuses a connection from it, by path,
                // instead of opening its own. Each one here passes the docs page's messages on, until the frame is removed.
                const docsPageConnections = window.parent.__whmEventSourceWrapper ?? {};
                window.__whmEventSourceWrapper = Object.fromEntries(
                    Object.entries(docsPageConnections).map(([path, connection]) => [
                        path,
                        {
                            addMessageListener: listener =>
                                connection.addMessageListener(message => {
                                    if (window.frameElement) listener(message);
                                }),
                        },
                    ]),
                );
            }
        </script>

        <script>
            // frameElement: the <iframe> this page renders in, named iframe--<story id> on a docs page.
            if (window.frameElement?.id.startsWith('iframe--')) {
                // preventScroll: focus the element without scrolling it, or the pages around it, into view.
                const focus = HTMLElement.prototype.focus;
                HTMLElement.prototype.focus = function (options) {
                    focus.call(this, { ...options, preventScroll: true });
                };
            }
        </script>
    `,
    framework: {
        name: '@storybook/nextjs',
        options: {},
    },
};

export default config;
