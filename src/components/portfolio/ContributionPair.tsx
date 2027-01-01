import type { Contribution } from '@src/content/experience';
import { roleDetailCopy } from '@src/content/role-detail';
import styles from './ContributionPair.module.css';

export function ContributionPair({ contribution, idPrefix }: { contribution: Contribution; idPrefix: string }) {
    const headingId = `${idPrefix}-${contribution.id}-heading`;
    return (
        <article className={styles.pair} aria-labelledby={headingId}>
            <div className={styles.topic}>
                <h3 id={headingId}>{contribution.title}</h3>
                {contribution.pending && <span>{roleDetailCopy.pendingLabel}</span>}
            </div>
            <dl className={styles.columns}>
                <div className={styles.work}>
                    <dt>{roleDetailCopy.workLabel}</dt>
                    <dd>{contribution.work}<span className={styles.connector} aria-hidden="true">→</span></dd>
                </div>
                <div className={styles.impact}>
                    <dt>{roleDetailCopy.impactLabel}</dt>
                    <dd>{contribution.impact}</dd>
                </div>
            </dl>
        </article>
    );
}
