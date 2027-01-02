const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

// Exercise the real component effect; only React/viewport boundaries are stubbed.
function mountPinball(reduced = false) {
    let top = 850;
    let nextFrame = 0;
    let cleanup;
    const frames = new Map();
    const listeners = new Map();
    const mediaListeners = new Map();
    const properties = new Map();
    const element = {
        style: { setProperty: (name, value) => properties.set(name, value) },
        getBoundingClientRect: () => ({ top }),
    };
    const media = {
        matches: reduced,
        addEventListener: (name, callback) => mediaListeners.set(name, callback),
        removeEventListener: (name, callback) => { if (mediaListeners.get(name) === callback) mediaListeners.delete(name); },
    };
    const window = {
        innerHeight: 1000,
        matchMedia: () => media,
        requestAnimationFrame: (callback) => { frames.set(++nextFrame, callback); return nextFrame; },
        cancelAnimationFrame: (id) => frames.delete(id),
        addEventListener: (name, callback) => listeners.set(name, callback),
        removeEventListener: (name, callback) => { if (listeners.get(name) === callback) listeners.delete(name); },
    };
    const effects = [];
    const exports = {};
    const source = fs.readFileSync('src/components/portfolio/AboutIllustrations.tsx', 'utf8');
    const { outputText } = ts.transpileModule(source, {
        compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
    });
    vm.runInNewContext(outputText, {
        exports, window,
        require: (name) => {
            if (name === 'react') return { useRef: () => ({ current: element }), useEffect: (effect) => effects.push(effect) };
            if (name.endsWith('.css')) return { default: new Proxy({}, { get: (_, key) => key }) };
            return require(name);
        },
    });
    exports.PinballIllustration();
    for (const effect of effects) cleanup = effect();
    return {
        frames, listeners, mediaListeners, window,
        setTop: (value) => { top = value; },
        flush: () => { const pending = [...frames.values()]; frames.clear(); pending.forEach((callback) => callback()); },
        event: (name) => listeners.get(name)?.(),
        reduce: (value) => { media.matches = value; mediaListeners.get('change')?.(); },
        progress: () => Number(properties.get('--pinball-progress')),
        cleanup: () => cleanup?.(),
    };
}

test('pinball scrubs with viewport position, reverses, and does not run while idle', () => {
    const page = mountPinball();
    page.flush();
    assert.equal(page.progress(), 0);
    page.setTop(525);
    page.event('scroll');
    page.event('scroll');
    assert.equal(page.frames.size, 1, 'Scroll updates are coalesced into one frame.');
    page.flush();
    assert.equal(page.progress(), 0.5);
    assert.equal(page.frames.size, 0, 'No continuous animation loop.');
    page.setTop(-100);
    page.event('scroll');
    page.flush();
    assert.equal(page.progress(), 1, 'Progress is clamped after leaving the playback range.');
    page.setTop(525);
    page.event('scroll');
    page.flush();
    assert.equal(page.progress(), 0.5, 'Scrolling back rewinds.');
    page.setTop(1200);
    page.event('resize');
    page.flush();
    assert.equal(page.progress(), 0);
    page.event('scroll');
    page.cleanup();
    assert.equal(page.frames.size, 0);
    assert.equal(page.listeners.size, 0);
    assert.equal(page.mediaListeners.size, 0);
});

test('pinball respects initial and changing reduced-motion preferences', () => {
    const page = mountPinball(true);
    page.setTop(525);
    page.flush();
    assert.equal(page.progress(), 0);
    page.reduce(false);
    page.flush();
    assert.equal(page.progress(), 0.5);
    page.reduce(true);
    page.flush();
    assert.equal(page.progress(), 0);
    page.cleanup();
});
