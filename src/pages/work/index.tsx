import Head from 'next/head';
import { portfolio } from '@src/content/portfolio';
import { WorkList } from '@src/components/portfolio/WorkList';
import { Eyebrow } from '@src/components/portfolio/ui';
import styles from '@src/components/portfolio/sections.module.css';

export default function Work() {
    return (
        <>
            <Head><title>{`${portfolio.workPage.title} — ${portfolio.site.title}`}</title></Head>
            <div className={styles.pageIntro}>
                <Eyebrow>{portfolio.workPage.eyebrow}</Eyebrow>
                <h1>{portfolio.workPage.title}</h1>
                <p>{portfolio.workPage.description}</p>
            </div>
            <WorkList />
        </>
    );
}
