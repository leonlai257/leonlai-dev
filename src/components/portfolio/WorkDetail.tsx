import Head from 'next/head';
import Link from 'next/link';
import { portfolio } from '@src/content/portfolio';
import { roleDetailCopy } from '@src/content/role-detail';
import type { Experience } from '@src/content/experience';
import { Eyebrow, Section, Tag } from './ui';
import { ContributionPair } from './ContributionPair';
import styles from './WorkDetail.module.css';

export function WorkDetail({ work }: { work: Experience }) {
    return (
        <>
            <Head>
                <title>{`${work.employer} — ${portfolio.site.title}`}</title>
                <meta name="description" content={`${work.title} · ${work.period}. ${work.context}`} />
            </Head>
            <div className={styles.intro}>
                <Link className={styles.back} href="/work">← {portfolio.actions.back}</Link>
                <Eyebrow>{work.title}</Eyebrow>
                <h1>{work.employer}</h1>
                <p className={styles.period}>{work.period}</p>
                <p className={styles.context}>{work.context}</p>
                {work.technologies.length > 0 && (
                    <ul className={styles.technologies} aria-label={roleDetailCopy.technologiesLabel}>
                        {work.technologies.map((tag) => <li key={tag}><Tag>{tag}</Tag></li>)}
                    </ul>
                )}
                <aside className={styles.draft}>
                    <span>{roleDetailCopy.draftLabel}</span>{roleDetailCopy.draftNotice}
                </aside>
            </div>
            <Section id="contributions" title={roleDetailCopy.contributionHeading}>
                {work.contributions.map((contribution) => (
                    <ContributionPair key={contribution.id} contribution={contribution} idPrefix={work.slug} />
                ))}
            </Section>
        </>
    );
}
