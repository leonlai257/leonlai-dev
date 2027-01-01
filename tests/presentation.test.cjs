const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');

// Render the actual components and content; only CSS Module names need a stand-in.
function loadSource(filename, cache = new Map()) {
    const absolute = path.resolve(filename);
    if (cache.has(absolute)) return cache.get(absolute);
    const exports = {};
    cache.set(absolute, exports);
    const { outputText } = ts.transpileModule(fs.readFileSync(absolute, 'utf8'), {
        compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
    });
    vm.runInNewContext(outputText, {
        exports,
        require: (name) => {
            if (name.endsWith('.css')) return { default: new Proxy({}, { get: (_, key) => key }) };
            if (name.startsWith('.') || name.startsWith('@src/')) {
                const base = name.startsWith('@src/') ? path.resolve('src', name.slice(5)) : path.resolve(path.dirname(absolute), name);
                const file = ['.ts', '.tsx'].map((extension) => base + extension).find((candidate) => fs.existsSync(candidate));
                assert.ok(file, `Source import exists: ${name}`);
                return loadSource(file, cache);
            }
            return require(name);
        },
    });
    return exports;
}

test('native section navigation is smooth unless reduced motion is preferred', () => {
    const css = fs.readFileSync('src/styles/globals.css', 'utf8');
    assert.ok(/html\s*\{[^}]*scroll-behavior:\s*smooth/.test(css));
    assert.ok(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{\s*html\s*\{[^}]*scroll-behavior:\s*auto/.test(css));
});

test('About gives the fun fact a lead treatment and selectively emphasizes the current focus', () => {
    const { About } = loadSource('src/components/portfolio/About.tsx');
    const html = renderToStaticMarkup(React.createElement(About));
    assert.ok(/<p class="paragraph opening">/.test(html), 'The fun-fact paragraph is the reading lead.');
    assert.ok(html.includes('<span class="funFact">Fun fact about me:</span>'));
    assert.ok(html.includes('<strong class="highlight">backend systems, databases, and infrastructure</strong>'));
    assert.ok(html.includes('<strong class="highlight">end-to-end technical ownership</strong>'));
    assert.ok(html.includes('<em>Moon Safari</em>'));
    assert.equal((html.match(/<p\b/g) || []).length, 6, 'The original paragraph structure is preserved.');
});
