import type { Route } from 'next';

// These pages don't exist yet, so typed routes can't check them: drop the casts once they do.
export const LEGAL_ROUTES = {
    termsAndConditions: '/terms-and-conditions' as Route,
    privacyPolicy: '/privacy-policy' as Route,
    cookiePolicy: '/cookie-policy' as Route,
    contact: '/contact' as Route,
} as const;
