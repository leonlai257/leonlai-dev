import { useEffect, useRef } from 'react';
import styles from './About.module.css';

// Original margin illustrations; no external artwork or audio.
export function PinballIllustration() {
    const illustration = useRef<SVGSVGElement>(null);

    useEffect(() => {
        const svg = illustration.current;
        if (!svg) return;
        const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
        let frame: number | null = null;
        const update = () => {
            frame = null;
            // Scrub one sequence as the machine moves from 85% to 20% down the viewport.
            const progress = motion.matches ? 0 : Math.max(0, Math.min(1,
                (window.innerHeight * 0.85 - svg.getBoundingClientRect().top) / (window.innerHeight * 0.65),
            ));
            svg.style.setProperty('--pinball-progress', String(progress));
        };
        const schedule = () => {
            if (frame === null) frame = window.requestAnimationFrame(update);
        };
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        motion.addEventListener('change', schedule);
        schedule();
        return () => {
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
            motion.removeEventListener('change', schedule);
            if (frame !== null) window.cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <svg ref={illustration} viewBox="0 0 140 180" fill="none" aria-hidden="true" focusable="false">
            <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M28 10h84l12 148H16L28 10Z" opacity="0.55" />
                <path d="M36 19h68l9 128H25L36 19Z" opacity="0.3" />
                <path d="M24 158v11h92v-11M37 169l-3 8m69-8 3 8" opacity="0.4" />
                <path d="M42 32c-13 19-13 45-9 65m66-66c9 17 12 37 10 59" opacity="0.5" />
                <circle cx="55" cy="49" r="10" />
                <circle cx="84" cy="70" r="10" />
                <circle cx="49" cy="87" r="8" />
                <circle cx="55" cy="49" r="4" opacity="0.4" />
                <circle cx="84" cy="70" r="4" opacity="0.4" />
                <path d="m33 107 12 9-4 12m57-21-12 9 4 12" opacity="0.6" />
                <path className={styles.flipperLeft} d="m47 131 15 6c4 2 2 7-2 6l-16-5c-5-2-2-9 3-7Z" />
                <path className={styles.flipperRight} d="m86 131-15 6c-4 2-2 7 2 6l16-5c5-2 2-9-3-7Z" />
                <path d="m71 24 3 5-3 5-3-5 3-5Z" opacity="0.5" />
                <path d="m63 102 7-5 5 3" strokeDasharray="2 5" opacity="0.4" />
            </g>
            <circle className={styles.pinballBall} cx="79" cy="98" r="3.5" fill="var(--p-text)" />
        </svg>
    );
}

// Generic record geometry, drawn independently of any album artwork.
export function RecordIllustration() {
    return (
        <svg className={styles.record} viewBox="0 0 140 140" fill="none" aria-hidden="true" focusable="false">
            <circle cx="70" cy="70" r="60" stroke="currentColor" strokeWidth="1.5" opacity="0.65" />
            <g stroke="currentColor" opacity="0.22">
                <circle cx="70" cy="70" r="51" />
                <circle cx="70" cy="70" r="45" />
                <circle cx="70" cy="70" r="39" />
                <circle cx="70" cy="70" r="33" />
            </g>
            <path d="M28 52a46 46 0 0 1 29-25m26 86a46 46 0 0 0 29-25" stroke="currentColor" strokeWidth="2" opacity="0.5" />
            <circle cx="70" cy="70" r="21" stroke="currentColor" fill="currentColor" fillOpacity="0.08" />
            <circle cx="70" cy="70" r="3" stroke="currentColor" />
        </svg>
    );
}


