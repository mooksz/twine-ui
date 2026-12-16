import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    /**
     * This repo maintains its own CLAUDE.md by hand; don't let `next dev`
     * auto-inject a Next.js agent-rules block into it.
     */
    agentRules: false,
    typedRoutes: true,
    images: {
        /**
         * Next defaults to webp only. The first format the browser's Accept
         * header allows wins, so AVIF (smaller) goes first with webp as the
         * fallback.
         */
        formats: ['image/avif', 'image/webp'],
    },
};

export default nextConfig;
