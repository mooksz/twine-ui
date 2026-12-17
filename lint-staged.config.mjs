const lintStagedConfig = {
    '*.{js,jsx,ts,tsx}': ['eslint --fix'],
    '*.scss': ['stylelint --fix'],
    // A changed spec needs its Jest copy regenerated (`pnpm jest:sync`): fails the commit until it is.
    '*.spec.{ts,tsx}': () => 'node scripts/generate-jest-specs.mjs --check',
    '*': ['prettier --write --ignore-unknown'],
};

export default lintStagedConfig;
