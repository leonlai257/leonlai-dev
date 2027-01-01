
import { portfolio } from '@src/content/portfolio';
import { aboutPresentation } from '@src/content/about-presentation';
import { Section } from './ui';
import { PinballIllustration, RecordIllustration } from './AboutIllustrations';
import styles from './About.module.css';

export function About() {
    const { about } = portfolio;
    const tokens = [aboutPresentation.openingQuote, about.albumTitle, about.albumArtist];
    const emphasis = new RegExp(`(${tokens.map((text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
    return (
        <Section id="about" {...portfolio.sections.about}>
            <div className={styles.body}>
                {aboutPresentation.chapters.map((chapter, index) => (
                    <div className={styles.chapter} aria-labelledby={`about-${chapter.id}`} key={chapter.id}>
                        <div className={styles.chapterAside}>
                            <h3 className={styles.chapterTitle} id={`about-${chapter.id}`}>
                                <span className={styles.chapterNumber} aria-hidden="true">0{index + 1}</span>
                                {chapter.title}
                            </h3>
                            {chapter.illustration === 'pinball' && (
                                <div className={styles.pinball}><PinballIllustration /></div>
                            )}
                            {chapter.illustration === 'record' && (
                                <figure className={styles.albumArt}>
                                    <RecordIllustration />
                                    <figcaption><em>
                                        {about.albumLabel}<br />
                                        <span className={styles.albumHighlight}>{about.albumTitle}</span>
                                        {' - '}
                                        <span className={styles.albumHighlight}>{about.albumArtist}</span>
                                    </em></figcaption>
                                </figure>
                            )}
                        </div>
                        <div className={styles.prose}>
                            {about.paragraphs.slice(chapter.start, chapter.end).map((paragraph) => (
                                <p className={styles.paragraph} key={paragraph}>
                                    {paragraph.split(emphasis).map((part, partIndex) => {
                                        const key = `${partIndex}-${part}`;
                                        if (part === aboutPresentation.openingQuote) return (
                                            <span key={key} className={styles.funFact}>
                                                <span className={styles.quoteLabel}>{aboutPresentation.openingLabel}</span>
                                                <span className={styles.quoteText}>{part.slice(aboutPresentation.openingLabel.length)}</span>
                                            </span>
                                        );
                                        if (part === about.albumTitle) return <em key={key}>{part}</em>;
                                        return part;
                                    })}
                                </p>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
}
