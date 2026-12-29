"use strict";
/*
 * Pairs a card's artwork with the feature page's hero during page transitions.
 * Loaded as a small classic script in <head>, because the browser may ask for the
 * names before module scripts run. The pages work the same without it.
 */
(() => {
    const KEY = 'cw-last-feature';
    const NAME = 'cw-media';
    const root = document.documentElement;
    const feature = root.dataset['feature'];
    const remember = (id) => {
        try {
            sessionStorage.setItem(KEY, id);
        }
        catch {
            /* Private modes can block storage. The page then cross-fades. */
        }
    };
    const recall = () => {
        try {
            return sessionStorage.getItem(KEY);
        }
        catch {
            return null;
        }
    };
    // Feature pages name their hero in CSS, so they only record where the reader is.
    if (feature) {
        remember(feature);
        addEventListener('pageshow', () => remember(feature));
        return;
    }
    // Coming back from a feature page: wait for the card list before the first frame,
    // so the artwork has a card to shrink into. First visits are never held up.
    if (recall() && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const wait = document.createElement('link');
        wait.rel = 'expect';
        wait.setAttribute('href', '#features-end');
        wait.setAttribute('blocking', 'render');
        document.head.append(wait);
    }
    const media = (id) => id ? (document.getElementById(`card-${id}`)?.querySelector('.media') ?? null) : null;
    const clear = () => {
        for (const el of document.querySelectorAll('.media'))
            el.style.removeProperty('view-transition-name');
    };
    const onScreen = (el) => {
        const box = el.getBoundingClientRect();
        return box.height > 0 && box.bottom > 0 && box.top < innerHeight;
    };
    const pair = (id) => {
        clear();
        const el = media(id);
        if (el && onScreen(el))
            el.style.setProperty('view-transition-name', NAME);
    };
    // Leaving: name the card for the page being opened, whether by click, keyboard or the Forward button.
    addEventListener('pageswap', (event) => {
        if (event.viewTransition)
            pair(/\/features\/([\w-]+)\//.exec(event.activation?.entry?.url ?? '')?.[1] ?? null);
    });
    addEventListener('pagereveal', (event) => {
        if (!event.viewTransition) {
            clear();
            return;
        }
        const id = recall();
        // A link to #card-… scrolls after this event, so scroll there first to match.
        if (id && location.hash === `#card-${id}`)
            document.getElementById(`card-${id}`)?.scrollIntoView({ block: 'start' });
        pair(id);
        void event.viewTransition.finished.finally(clear);
    });
})();
