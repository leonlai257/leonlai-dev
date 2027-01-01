import type { AppProps } from 'next/app';
import { SiteLayout } from '@src/components/portfolio/SiteLayout';
import '../styles/tokens.css';
import '../styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
    return (
        <SiteLayout>
            <Component {...pageProps} />
        </SiteLayout>
    );
}
