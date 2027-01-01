import { portfolio } from '@src/content/portfolio';
import styles from './SectionTabs.module.css';

export function SectionTabs() {
    return (
        <nav className={styles.tabs} aria-label={portfolio.site.introNavigationLabel}>
            {portfolio.site.navigation.map((item) => (
                <a key={item.href} href={item.href.slice(1)}>{item.label}</a>
            ))}
        </nav>
    );
}
