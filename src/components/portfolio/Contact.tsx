import { portfolio } from '@src/content/portfolio';
import { ActionLink, Section } from './ui';
import styles from './sections.module.css';

export function Contact() {
    return (
        <Section id="contact" {...portfolio.sections.contact}>
            <div className={styles.actions}>{portfolio.contacts.map((contact, index) => <ActionLink key={contact.label} href={contact.href} secondary={index !== 0}>{contact.label}</ActionLink>)}</div>
        </Section>
    );
}
