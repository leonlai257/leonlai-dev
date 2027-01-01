import type { ReactNode } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { portfolio } from '@src/content/portfolio';
import { ScrollRail } from './ScrollRail';
import styles from './SiteLayout.module.css';

export function SiteLayout({ children }: { children: ReactNode }) {
    const { site } = portfolio;
    const isHome = useRouter().pathname === '/';
    return (
        <div className={styles.site}>
            <Head>
                <title>{site.title}</title>
                <meta name="description" content={site.description} />
                <meta name="robots" content="noindex, nofollow" />
                <meta name="theme-color" content="#111218" />
            </Head>
            <a className={styles.skip} href="#main-content">{site.skipLabel}</a>
            {isHome && <ScrollRail />}
            <div className={styles.container}>
                {!isHome && (
                    <header className={styles.header}>
                        <Link href="/" className={styles.brand}><span aria-hidden="true">← </span>{site.homeLabel}</Link>
                        <nav aria-label="Main navigation">
                            {site.navigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
                        </nav>
                    </header>
                )}
                <main id="main-content" tabIndex={-1}>{children}</main>
            </div>
        </div>
    );
}
