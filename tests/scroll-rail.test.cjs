const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

// Exercise the real component effect without adding a DOM or test-framework dependency.
function mountRail({ hash = '', scrollY = 0, height = 1000 } = {}) {
    const listeners = new Map();
    const frames = new Map();
    const state = [];
    class Element {
        constructor(hash) { this.hash = hash; }
        closest() { return this; }
    }
    let cleanup;
    let nextFrame = 0;
    const tops = { intro: 0, work: 960, about: 1754.796875, contact: 2206.859375 };
    const window = {
        location: { hash }, scrollY, innerHeight: height,
        getComputedStyle: () => ({ scrollMarginTop: '24px' }),
        addEventListener: (name, fn) => listeners.set(name, fn),
        removeEventListener: (name) => listeners.delete(name),
        requestAnimationFrame: (fn) => { frames.set(++nextFrame, fn); return nextFrame; },
        cancelAnimationFrame: (id) => frames.delete(id),
    };
    const document = {
        documentElement: { scrollHeight: 2523 },
        getElementById: (id) => id in tops ? {
            id,
            getBoundingClientRect: () => ({ top: tops[id] - window.scrollY, bottom: 960 - window.scrollY }),
        } : null,
    };
    const react = {
        useState: (initial) => {
            const index = state.length;
            state.push(initial);
            return [initial, (value) => { state[index] = value; }];
        },
        useEffect: (effect) => { cleanup = effect(); },
    };
    const source = fs.readFileSync('src/components/portfolio/ScrollRail.tsx', 'utf8');
    const { outputText } = ts.transpileModule(source, {
        compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
    });
    const exports = {};
    vm.runInNewContext(outputText, {
        exports, window, document, Element,
        require: (name) => {
            if (name === 'react') return react;
            if (name === 'react/jsx-runtime') return { jsx: () => null, jsxs: () => null };
            if (name.endsWith('.css')) return { default: {} };
            if (name === '@src/content/portfolio') return { portfolio: { site: {
                navigation: ['work', 'about', 'contact'].map((id) => ({ href: `/#${id}`, label: id })),
            } } };
            throw new Error(`Unexpected import: ${name}`);
        },
    });
    exports.ScrollRail();
    return {
        window, listeners, frames, cleanup,
        clickAnchor(hash) {
            listeners.get('click')?.({ target: new Element(hash), button: 0 });
        },
        get active() { return state[1]; },
        get visible() { return state[0]; },
        dispatch(name, event) {
            listeners.get(name)?.(event);
            for (const [id, fn] of frames) { frames.delete(id); fn(); }
        },
    };
}

test('short-page About anchor remains selected at its clamped bottom position', () => {
    const rail = mountRail({ hash: '#about', scrollY: 1523 });
    assert.equal(rail.active, 'about');
    assert.equal(rail.visible, true);
});

test('hash changes select About and Contact without a scroll event', () => {
    const rail = mountRail({ scrollY: 1523 });
    for (const id of ['about', 'contact', 'about']) {
        rail.window.location.hash = `#${id}`;
        rail.dispatch('hashchange');
        assert.equal(rail.active, id);
        assert.equal(rail.window.scrollY, 1523);
    }
});

test('initial anchors select their destination, including an anchor scroll after mount', () => {
    for (const [id, y] of [['work', 936], ['about', 1523], ['contact', 1523]]) {
        const rail = mountRail({ hash: `#${id}` });
        rail.window.scrollY = y;
        rail.dispatch('scroll');
        assert.equal(rail.active, id);
    }
});

test('manual scrolling releases the selected anchor and does not revive a stale hash', () => {
    const rail = mountRail({ hash: '#about', scrollY: 1523 });
    rail.window.scrollY = 1000;
    rail.dispatch('scroll');
    assert.equal(rail.active, 'work');
    rail.window.scrollY = 1523;
    rail.dispatch('scroll');
    assert.equal(rail.active, 'contact');
    assert.equal(rail.window.location.hash, '#about');
    rail.window.scrollY = 0;
    rail.dispatch('scroll');
    assert.equal(rail.visible, false);
});

test('clicking the unchanged hash reselects its anchor after manual scrolling', () => {
    const rail = mountRail({ hash: '#about', scrollY: 1523 });
    rail.window.scrollY = 1000;
    rail.dispatch('scroll');
    rail.clickAnchor('#about');
    rail.window.scrollY = 1523;
    rail.dispatch('scroll');
    assert.equal(rail.active, 'about');
});

test('unclamped anchors follow the native scroll margin and release on resize', () => {
    const rail = mountRail({ hash: '#about', scrollY: 1730.796875, height: 600 });
    assert.equal(rail.active, 'about');
    rail.window.innerHeight = 1000;
    rail.window.scrollY = 1523;
    rail.dispatch('resize');
    assert.equal(rail.active, 'about');
    rail.window.innerHeight = 600;
    rail.dispatch('resize');
    assert.equal(rail.active, 'about');
    rail.window.scrollY = 1923;
    rail.dispatch('scroll');
    assert.equal(rail.active, 'contact');
});

test('unknown hashes fall back to geometry and unmount cleans up listeners and frames', () => {
    const rail = mountRail({ hash: '#unknown', scrollY: 1523 });
    assert.equal(rail.active, 'contact');
    rail.listeners.get('scroll')();
    rail.listeners.get('resize')();
    assert.equal(rail.frames.size, 1);
    rail.cleanup();
    assert.equal(rail.listeners.size, 0);
    assert.equal(rail.frames.size, 0);
});

test('smooth anchor navigation preserves the destination through intermediate scroll frames', () => {
    const rail = mountRail();
    rail.window.location.hash = '#about';
    rail.dispatch('hashchange');
    for (const y of [100, 700, 1100, 1523]) {
        rail.window.scrollY = y;
        rail.dispatch('scroll');
        assert.equal(rail.active, 'about', `About remains selected at scrollY ${y}.`);
    }
    assert.equal(rail.active, 'about');
});

test('manual input releases an unfinished smooth anchor selection', () => {
    for (const [event, payload] of [['wheel'], ['touchstart'], ['pointerdown'], ['keydown', { key: 'PageDown' }]]) {
        const rail = mountRail();
        rail.window.location.hash = '#about';
        rail.dispatch('hashchange');
        rail.window.scrollY = 700;
        rail.dispatch('scroll');
        rail.dispatch(event, payload);
        rail.window.scrollY = 1000;
        rail.dispatch('scroll');
        assert.equal(rail.active, 'work', `${event} releases the destination.`);
        rail.window.scrollY = 1523;
        rail.dispatch('scroll');
        assert.equal(rail.active, 'contact', `${event} does not revive the stale hash.`);
    }
});

test('input without scrolling does not clear a settled anchor', () => {
    const rail = mountRail({ hash: '#about', scrollY: 1523 });
    rail.dispatch('pointerdown');
    assert.equal(rail.active, 'about');
});
