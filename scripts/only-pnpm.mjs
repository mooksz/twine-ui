/*
 * README.md → Why pnpm: the repo only installs with pnpm.
 * npm_config_user_agent: set by the package manager running this script, e.g. "pnpm/12.30.1 npm/? node/v24…".
 */
if (!process.env.npm_config_user_agent?.startsWith('pnpm/')) {
    console.error('Install with pnpm (README.md → Why pnpm).');
    process.exit(1);
}
