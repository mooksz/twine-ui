const lintStagedConfig = {
    '*.{js,jsx,ts,tsx}': ['eslint --fix'],
    '*.scss': ['stylelint --fix'],
    // A changed spec needs its Jest copy regenerated (`pnpm jest:sync`): fails the commit until it is.
    '*.spec.{ts,tsx}': () => 'pnpm jest:check',
    // A changed import can change what a component needs (`pnpm needs:sync`): fails the commit until the lists are right.
    '{components,consts,dictionary,features,hooks,providers,styles,types,utils}/**/*.{ts,tsx,scss}': () =>
        'pnpm needs:check',
    '*': ['prettier --write --ignore-unknown'],
};

export default lintStagedConfig;
