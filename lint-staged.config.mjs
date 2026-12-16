const lintStagedConfig = {
    '*.{js,jsx,ts,tsx}': ['eslint --fix'],
    '*.scss': ['stylelint --fix'],
    '*': ['prettier --write --ignore-unknown'],
};

export default lintStagedConfig;
