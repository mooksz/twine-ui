import type { Route } from 'next';

// These pages don't exist yet, so typed routes can't check them: drop the casts once they do.
export const PAGE_ROUTES = {
    allProducts: '/products' as Route,
    productOne: '/products/product-one' as Route,
    productTwo: '/products/product-two' as Route,
    productThree: '/products/product-three' as Route,
    about: '/about' as Route,
    faq: '/faq' as Route,
    contact: '/contact' as Route,
} as const;
