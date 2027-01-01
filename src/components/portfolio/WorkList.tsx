import { useEffect, useState } from 'react';
import { portfolio } from '@src/content/portfolio';
import { experience, getExperienceYears } from '@src/content/experience';
import type { ExperienceSummary } from '@src/content/experience';
import { Section } from './ui';
import styles from './WorkList.module.css';

export function WorkItem({ work }: { work: ExperienceSummary }) {
    return (
        <li>
            <div className={styles.row}>
                <div className={styles.identity}>
                    <h3>{work.employer}</h3>
                    <span className={styles.role}>{work.title}</span>
                </div>
                <span className={styles.period}>{work.period}</span>
            </div>
        </li>
    );
}

export function WorkList() {
    const [years, setYears] = useState<string | null>(null);

    useEffect(() => {
        const update = () => setYears(getExperienceYears(experience).toFixed(1));
        update();
        const timer = window.setInterval(update, 60 * 60 * 1000);
        return () => window.clearInterval(timer);
    }, []);

    return (
        <Section id="work" {...portfolio.sections.work} headingMeta={
            <span className={styles.experience} aria-label="Total professional experience">
                {years ?? '—'} years
            </span>
        }>
            <ol className={styles.list}>{experience.map((work) => <WorkItem key={work.slug} work={work} />)}</ol>
        </Section>
    );
}
