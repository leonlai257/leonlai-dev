import { useEffect, useState } from 'react';
import { portfolio } from '@src/content/portfolio';
import styles from './ScrollRail.module.css';

const destinations = portfolio.site.navigation.map((item) => ({
    ...item,
    id: item.href.split('#')[1],
}));

export function ScrollRail() {
    const [visible, setVisible] = useState(false);
    const [active, setActive] = useState(destinations[0].id);

    useEffect(() => {
        let frame: number | null = null;
        let selectedId = window.location.hash.slice(1);
        let previousScrollY = window.scrollY;
        let navigating = Boolean(selectedId);

        const update = () => {
            frame = null;
            const intro = document.getElementById('intro');
            const sections = destinations
                .map((item) => document.getElementById(item.id))
                .filter((element): element is HTMLElement => element !== null);
            const readingLine = window.innerHeight * 0.45;
            const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
            const selected = sections.find((section) => section.id === selectedId);
            const maximumScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
            const selectedTop = selected
                ? selected.getBoundingClientRect().top + window.scrollY
                    - (parseFloat(window.getComputedStyle(selected).scrollMarginTop) || 0)
                : -1;
            const atSelected = Boolean(selected && Math.abs(window.scrollY - Math.max(0, Math.min(selectedTop, maximumScroll))) <= 2);

            // Keep explicit intent throughout native smooth scrolling, not just at
            // its endpoint. Once settled, scrolling away releases the selection.
            if (!selected || atSelected) navigating = false;
            if (window.scrollY !== previousScrollY && !atSelected && !navigating) selectedId = '';
            previousScrollY = window.scrollY;
            const current = atSelected || navigating ? selected : atBottom
                ? sections[sections.length - 1]
                : [...sections].reverse().find((section) => section.getBoundingClientRect().top <= readingLine);

            setVisible(Boolean(intro && intro.getBoundingClientRect().bottom <= readingLine));
            setActive(current?.id || destinations[0].id);
        };

        const scheduleUpdate = () => {
            if (frame === null) frame = window.requestAnimationFrame(update);
        };

        const onHashChange = () => {
            selectedId = window.location.hash.slice(1);
            previousScrollY = window.scrollY;
            navigating = true;
            scheduleUpdate();
        };

        const onAnchorClick = (event: MouseEvent) => {
            if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            const anchor = event.target instanceof Element
                ? event.target.closest<HTMLAnchorElement>('a[href^="#"]')
                : null;
            if (!anchor || !destinations.some((item) => `#${item.id}` === anchor.hash)) return;
            // Clicking the current hash does not emit hashchange. Observe the intent
            // without preventing the browser's native navigation or focus behavior.
            selectedId = anchor.hash.slice(1);
            previousScrollY = window.scrollY;
            navigating = true;
            scheduleUpdate();
        };

        const onManualScroll = () => {
            if (!navigating) return;
            selectedId = '';
            navigating = false;
            scheduleUpdate();
        };

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
            if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable]')) return;
            if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) onManualScroll();
        };

        update();
        window.addEventListener('scroll', scheduleUpdate, { passive: true });
        window.addEventListener('resize', scheduleUpdate);
        window.addEventListener('hashchange', onHashChange);
        window.addEventListener('click', onAnchorClick);
        window.addEventListener('wheel', onManualScroll, { passive: true });
        window.addEventListener('touchstart', onManualScroll, { passive: true });
        window.addEventListener('pointerdown', onManualScroll, { passive: true });
        window.addEventListener('keydown', onKeyDown);
        return () => {
            window.removeEventListener('scroll', scheduleUpdate);
            window.removeEventListener('resize', scheduleUpdate);
            window.removeEventListener('hashchange', onHashChange);
            window.removeEventListener('click', onAnchorClick);
            window.removeEventListener('wheel', onManualScroll);
            window.removeEventListener('touchstart', onManualScroll);
            window.removeEventListener('pointerdown', onManualScroll);
            window.removeEventListener('keydown', onKeyDown);
            if (frame !== null) window.cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <nav className={styles.rail} aria-label={portfolio.site.scrollNavigationLabel} hidden={!visible}>
            {destinations.map((item) => (
                <a key={item.id} href={`#${item.id}`} aria-current={active === item.id ? 'location' : undefined}>
                    <span className={styles.marker} aria-hidden="true" />
                    <span className={styles.label}>{item.label}</span>
                </a>
            ))}
        </nav>
    );
}
