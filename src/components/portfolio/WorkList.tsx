import { portfolio } from '@src/content/portfolio';
import { experience } from '@src/content/experience';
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
    return (
        <Section id="work" {...portfolio.sections.work}>
            <ol className={styles.list}>{experience.map((work) => <WorkItem key={work.slug} work={work} />)}</ol>
        </Section>
    );
}
