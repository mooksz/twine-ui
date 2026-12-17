export const WEB_APP = {
    name: 'Site Name',
    description: 'A short description of the site.',
    /*
     * CSS custom properties can't be read here, so this repeats the hex
     * value behind --clr-background (theme.css → --clr-white in
     * variables.css). web-app.test.ts fails if they drift.
     */
    themeColor: '#ffffff',
} as const;
