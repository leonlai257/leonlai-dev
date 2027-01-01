import Head from 'next/head';
import { Contact } from '@src/components/portfolio/Contact';
import { portfolio } from '@src/content/portfolio';
import styles from '@src/components/portfolio/sections.module.css';

export default function ContactPage() {
    return <><Head><title>{`Contact — ${portfolio.site.title}`}</title></Head><div className={styles.pageIntro}><h1>{portfolio.sections.contact.title}</h1></div><Contact /></>;
}
