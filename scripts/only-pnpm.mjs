/*
 * STYLE_GUIDE.md → Project Conventions: pnpm is the package manager.
 * npm_config_user_agent: set by the package manager running this script, e.g. "pnpm/12.8.1 npm/? node/v24…".
 */
if (!process.env.npm_config_user_agent?.startsWith('pnpm/')) {
    console.error('Install with pnpm (STYLE_GUIDE.md → Project Conventions).');
    process.exit(1);
}
