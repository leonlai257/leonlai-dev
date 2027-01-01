import Head from 'next/head';
import { portfolio } from '@src/content/portfolio';
import { ActionLink, Eyebrow } from '@src/components/portfolio/ui';
import styles from '@src/components/portfolio/sections.module.css';

export default function NotFound() {
    return (
        <>
            <Head><title>{`404 — ${portfolio.site.title}`}</title></Head>
            <div className={styles.pageIntro}><Eyebrow>404</Eyebrow><h1>{portfolio.notFound.title}</h1><p>{portfolio.notFound.description}</p></div>
            <div className={styles.pageIntro}><ActionLink href="/">{portfolio.notFound.action}</ActionLink></div>
        </>
    );
}
