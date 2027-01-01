import { portfolio } from '@src/content/portfolio';
import { Eyebrow } from './ui';
import { SectionTabs } from './SectionTabs';
import styles from './sections.module.css';

export function Intro({ headingLevel = 'h1' }: { headingLevel?: 'h1' | 'h2' }) {
    const Heading = headingLevel;
    return (
        <section id="intro" className={styles.intro} aria-labelledby="intro-heading">
            <div className={styles.introBody}>
                <p className={styles.greeting}>{portfolio.greeting}</p>
                <Heading id="intro-heading" className={styles.name}>
                    {portfolio.displayName}<span className={styles.nameDot} aria-hidden="true">.</span>
                </Heading>
                <Eyebrow>{portfolio.role}</Eyebrow>
                <p className={styles.headline}>
                    {portfolio.headline.split('\n').map((line, index) => (
                        index === 0 ? <span key={line}>{line}</span> : <em key={line}>{` ${line}`}</em>
                    ))}
                </p>
                <p className={styles.lead}>
                    {portfolio.introduction.split('\n').map((line, index) => (
                        <span key={line} className={index > 0 ? styles.leadAccent : undefined}>
                            {index === 0 ? line : ` ${line}`}
                        </span>
                    ))}
                </p>
                <SectionTabs />
            </div>
            <a className={styles.scrollPrompt} href="#work">
                <span>{portfolio.scrollPrompt}</span><span aria-hidden="true">↓</span>
            </a>
        </section>
    );
}
