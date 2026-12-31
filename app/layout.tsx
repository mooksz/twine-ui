import '@/styles/layers.css';
import type { Metadata, Viewport } from 'next';
import { DEFAULT_LOCALE } from '@consts/locales';
import { WEB_APP } from '@consts/web-app';
import { SkipLink } from '@/components/atoms/skip-link/SkipLink';
import { Footer } from '@/features/layout/components/footer/Footer';
import { Header } from '@/features/layout/components/header/Header';
import { LayoutProvider } from '@/providers/layout-provider/LayoutProvider';
import { Main } from '@/components/atoms/main/Main';
import '@/styles/reset.css';
import '@/styles/variables.css';
import '@/styles/theme.css';
import '@/styles/utilities.css';
import { FONT_VARIABLES } from '@/styles/fonts';
import { clsx } from 'clsx';

export const metadata: Metadata = {
    title: {
        template: `%s | ${WEB_APP.name}`,
        default: WEB_APP.name,
    },
    description: WEB_APP.description,
};

export const viewport: Viewport = {
    themeColor: WEB_APP.themeColor,
};

export default function RootLayout(props: Readonly<LayoutProps<'/'>>) {
    const { children } = props;

    return (
        <html lang={DEFAULT_LOCALE} className={clsx(FONT_VARIABLES)}>
            <body>
                <LayoutProvider>
                    <SkipLink />
                    <Header />
                    <Main>{children}</Main>
                    <Footer />
                </LayoutProvider>
            </body>
        </html>
    );
}
