import type { ReactNode } from 'react';
import Link from 'next/link';
import styles from './ui.module.css';

export function Eyebrow({ children }: { children: ReactNode }) {
    return <p className={styles.eyebrow}>{children}</p>;
}

export function Tag({ children }: { children: ReactNode }) {
    return <span className={styles.tag}>{children}</span>;
}

export function ActionLink({
    href,
    children,
    secondary = false,
}: {
    href: string;
    children: ReactNode;
    secondary?: boolean;
}) {
    return (
        <Link href={href} className={`${styles.action} ${secondary ? styles.secondary : ''}`}>
            {children}<span aria-hidden="true">↗</span>
        </Link>
    );
}

export function Section({
    id,
    title,
    description,
    children,
}: {
    id: string;
    title: string;
    description?: string;
    children: ReactNode;
}) {
    return (
        <section id={id} aria-labelledby={`${id}-heading`} className={styles.section}>
            <div className={styles.sectionHeading}>
                <h2 id={`${id}-heading`}>{title}</h2>
                {description && <p className={styles.description}>{description}</p>}
            </div>
            {children}
        </section>
    );
}
