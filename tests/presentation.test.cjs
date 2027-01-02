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

test('experience totals count overlapping roles once and advance with the current date', () => {
    const { getExperienceYears, experience } = loadSource('src/content/experience.ts');
    assert.equal(getExperienceYears(experience, new Date('2027-01-01T00:00:00Z')).toFixed(1), '7.3');
    assert.equal(getExperienceYears(experience, new Date('2028-01-01T00:00:00Z')).toFixed(1), '8.3');
    assert.equal(getExperienceYears([], new Date('2027-01-01T00:00:00Z')), 0);
    const roles = [
        { period: 'Jan 2020 - Jan 2021' },
        { period: 'Jul 2020 - Jan 2021' },
        { period: 'Jan 2022 - Present' },
    ];
    assert.equal(getExperienceYears(roles, new Date('2023-01-01T00:00:00Z')).toFixed(1), '2.0');
    assert.equal(getExperienceYears(roles, new Date('2019-01-01T00:00:00Z')), 0);
});

test('Work reserves a right-aligned experience counter beside its heading', () => {
    const { WorkList } = loadSource('src/components/portfolio/WorkList.tsx');
    const html = renderToStaticMarkup(React.createElement(WorkList));
    assert.match(html, /<h2 id="work-heading">Work<\/h2><span class="headingMeta"/);
    assert.match(html, /aria-label="Total professional experience"/);
    assert.match(html, /— years/);
    const css = fs.readFileSync('src/components/portfolio/ui.module.css', 'utf8');
    assert.match(css, /\.sectionHeadingWithMeta\s*\{[^}]*flex-direction:\s*row/);
});

test('native section navigation is smooth unless reduced motion is preferred', () => {
    const css = fs.readFileSync('src/styles/globals.css', 'utf8');
    assert.ok(/html\s*\{[^}]*scroll-behavior:\s*smooth/.test(css));
    assert.ok(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{\s*html\s*\{[^}]*scroll-behavior:\s*auto/.test(css));
});

test('About highlights the opening gaming anecdote as one literary quote', () => {
    const { About } = loadSource('src/components/portfolio/About.tsx');
    const html = renderToStaticMarkup(React.createElement(About));
    assert.equal((html.match(/<p class="paragraph">/g) || []).length, 6, 'Every story paragraph uses the same typography class.');
    assert.match(html, /<span class="quoteLabel">[^<]+<\/span><span class="quoteText">[^<]+<\/span>/, 'The quote has separate nonempty label and text elements.');
    assert.match(html, /<\/span><\/span>\s+[^<]+/, 'Regular body prose resumes after the quote.');
    assert.ok(!html.includes('<strong'), 'The story has no competing coloured emphasis.');
    assert.equal((html.match(/<p\b/g) || []).length, 6, 'The original paragraph structure is preserved.');
    const css = fs.readFileSync('src/components/portfolio/About.module.css', 'utf8');
    assert.match(css, /\.quoteText\s*\{[^}]*white-space:\s*normal/);
    assert.match(css, /@media\s*\(min-width:\s*768px\)\s*\{\s*\.quoteText\s*\{[^}]*white-space:\s*nowrap/);
    assert.doesNotMatch(css.match(/\.funFact\s*\{[^}]*\}/)?.[0] || '', /background:/, 'The quote is editorial rather than a tinted card.');
});

test('About groups the unchanged story into three chapters with personal margin illustrations', () => {
    const { About } = loadSource('src/components/portfolio/About.tsx');
    const html = renderToStaticMarkup(React.createElement(About));
    const chapters = html.split('<div class="chapter"').slice(1);
    assert.equal(chapters.length, 3);
    assert.deepEqual(chapters.map((chapter) => (chapter.match(/<p class="paragraph">/g) || []).length), [2, 1, 3]);
    assert.equal((html.match(/<h3\b/g) || []).length, chapters.length, 'Every chapter has a heading.');
    assert.ok(html.includes('class="pinball"'), 'The opening has an original pinball illustration.');
    assert.ok(html.includes('class="albumArt"'), 'The music chapter has a generic record motif.');
    assert.equal((html.match(/<figcaption>/g) || []).length, 1, 'There is one album caption.');
    const css = fs.readFileSync('src/components/portfolio/About.module.css', 'utf8');
    assert.match(css, /\.albumHighlight\s*\{\s*color:\s*var\(--p-accent\)/);
    assert.equal((html.match(/<svg\b/g) || []).length, 2);
    assert.doesNotMatch(html, /<img\b|<image\b|<audio\b|<iframe\b|<button\b|moon-safari-line-art/, 'The artwork has no cover-derived image or external media.');
    assert.equal(fs.existsSync('public/images/moon-safari-line-art.webp'), false, 'The rejected cover adaptation is not publicly accessible.');
});

test('the album caption has a label line followed by two highlighted names', () => {
    const { About } = loadSource('src/components/portfolio/About.tsx');
    const html = renderToStaticMarkup(React.createElement(About));
    const caption = html.match(/<figcaption>([\s\S]*?)<\/figcaption>/)?.[1];
    assert.ok(caption, 'The record has a caption.');
    assert.match(caption, /^<em>[^<]+<br\s*\/>\s*<span class="albumHighlight">[^<]+<\/span>[^<]+<span class="albumHighlight">[^<]+<\/span><\/em>$/, 'The italic caption has a line break before the highlighted album and artist.');
});

test('skip-link destination has no page-sized outline while controls keep visible focus', () => {
    const css = fs.readFileSync('src/styles/globals.css', 'utf8');
    assert.match(css, /:focus-visible\s*\{[^}]*outline:\s*2px solid var\(--p-accent\)/);
    assert.match(css, /main\[tabindex="-1"\]:focus\s*\{[^}]*outline:\s*none/);
});

test('pinball uses paused, scroll-scrubbed keyframes rather than a hover trigger', () => {
    const { PinballIllustration } = loadSource('src/components/portfolio/AboutIllustrations.tsx');
    const html = renderToStaticMarkup(React.createElement(PinballIllustration));
    for (const part of ['pinballBall', 'flipperLeft', 'flipperRight']) assert.ok(html.includes(`class="${part}"`));
    const css = fs.readFileSync('src/components/portfolio/About.module.css', 'utf8');
    for (const part of ['pinballBall', 'flipperLeft', 'flipperRight']) {
        assert.match(css, new RegExp(`\\.${part}\\s*\\{[^}]*animation:[^;]*both paused`));
    }
    assert.match(css, /animation-delay:\s*calc\(var\(--pinball-progress,\s*0\)\s*\*\s*-1s\)/);
    assert.doesNotMatch(css, /\.pinball:hover/);
    assert.match(css, /@keyframes pinballBounce/);
    assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{\s*\.pinball \.pinballBall,[\s\S]*?animation:\s*none/);
});

test('navigation and contact labels share directional underlines for hover and keyboard focus', () => {
    const { SectionTabs } = loadSource('src/components/portfolio/SectionTabs.tsx');
    const { Contact } = loadSource('src/components/portfolio/Contact.tsx');
    for (const component of [SectionTabs, Contact]) {
        const html = renderToStaticMarkup(React.createElement(component));
        assert.match(html, /class="[^"]*underlineLink[^"]*"/);
        assert.match(html, /<span class="linkUnderline">[^<]+<\/span>/);
    }
    const css = fs.readFileSync('src/styles/globals.css', 'utf8');
    assert.match(css, /\.linkUnderline::after\s*\{[^}]*transform:\s*scaleX\(0\);[^}]*transform-origin:\s*right/);
    assert.match(css, /\.underlineLink:hover \.linkUnderline::after,[\s\S]*?\.underlineLink:focus-visible \.linkUnderline::after\s*\{[^}]*transform:\s*scaleX\(1\);[^}]*transform-origin:\s*left/);
    assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{[\s\S]*?\.linkUnderline::after\s*\{[^}]*transition:\s*none/);
});

test('the record spins continuously around its centre unless reduced motion is preferred', () => {
    const { RecordIllustration } = loadSource('src/components/portfolio/AboutIllustrations.tsx');
    const html = renderToStaticMarkup(React.createElement(RecordIllustration));
    assert.match(html, /<svg[^>]*class="record"/);
    const css = fs.readFileSync('src/components/portfolio/About.module.css', 'utf8');
    assert.match(css, /\.record\s*\{[^}]*transform-origin:\s*center;[^}]*animation:\s*recordSpin\s+\d+s\s+linear\s+infinite/);
    assert.match(css, /@keyframes recordSpin\s*\{\s*to\s*\{\s*transform:\s*rotate\(360deg\)/);
    assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{\s*\.record\s*\{\s*animation:\s*none/);
});
