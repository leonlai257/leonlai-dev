import { portfolio } from '@src/content/portfolio';
import { aboutPresentation } from '@src/content/about-presentation';
import { Section } from './ui';
import styles from './About.module.css';

export function About() {
    const { about } = portfolio;
    const tokens = [aboutPresentation.openingLabel, ...aboutPresentation.highlights, about.albumTitle];
    const emphasis = new RegExp(`(${tokens.map((text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
    return (
        <Section id="about" {...portfolio.sections.about}>
            <div className={styles.body}>
                {about.paragraphs.map((paragraph, index) => (
                    <p className={index === 0 ? `${styles.paragraph} ${styles.opening}` : styles.paragraph} key={paragraph}>
                        {paragraph.split(emphasis).map((part, partIndex) => {
                            const key = `${partIndex}-${part}`;
                            if (part === aboutPresentation.openingLabel) return <span key={key} className={styles.funFact}>{part}</span>;
                            if (part === about.albumTitle) return <em key={key}>{part}</em>;
                            if (aboutPresentation.highlights.includes(part)) return <strong key={key} className={styles.highlight}>{part}</strong>;
                            return part;
                        })}
                    </p>
                ))}
            </div>
        </Section>
    );
}
