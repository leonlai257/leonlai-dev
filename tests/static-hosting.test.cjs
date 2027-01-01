const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const { startStaticServer } = require('./helpers/static-server.cjs');
const { assertStaticExport } = require('../scripts/ci-utils.cjs');

const root = path.resolve(__dirname, '..');
let server;

test.before(async () => {
    assertStaticExport(root);
    server = await startStaticServer(root);
});

test.after(async () => {
    if (server) await server.stop();
});

async function page(relative, options) {
    const response = await fetch(new URL(relative, server.url), { signal: AbortSignal.timeout(5000), ...options });
    return { response, body: await response.text() };
}

test('static hosting serves the exported homepage, not a Next development server', async () => {
    const { response, body } = await page('/');
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /text\/html/);
    assert.equal(body, fs.readFileSync(path.join(root, 'out/index.html'), 'utf8'));
    assert.match(body, /noindex, nofollow/);
    assert.match(body, /id="about"/);
});

test('static public indexes support direct loads and refreshes', async () => {
    for (const relative of ['/work', '/work/', '/projects', '/projects/', '/contact', '/contact/']) {
        for (let attempt = 0; attempt < 2; attempt++) {
            const { response, body } = await page(relative);
            assert.equal(response.status, 200, relative);
            assert.match(body, /<h1[\s>]/, relative);
            assert.doesNotMatch(body, /Nothing at this address/, relative);
            assert.equal(new URL(response.url).origin, new URL(server.url).origin);
        }
    }
});

test('static redirects canonicalize exported HTML files without trailing slashes', async () => {
    for (const canonical of ['/work', '/projects', '/contact']) {
        for (const relative of [`${canonical}/`, `${canonical}.html`]) {
            const { response } = await page(relative, { redirect: 'manual' });
            assert.equal(response.status, 307, relative);
            const destination = new URL(response.headers.get('location'), server.url);
            assert.equal(destination.pathname, canonical);
            assert.equal(destination.origin, new URL(server.url).origin);
        }
    }
});

test('static hosting serves real generated JS, CSS and a public asset', async () => {
    const html = fs.readFileSync(path.join(root, 'out/index.html'), 'utf8');
    const assets = [...html.matchAll(/(?:src|href)="([^"?#]+\.(?:js|css))"/g)].map((match) => match[1]);
    assert.ok(assets.some((asset) => asset.endsWith('.js')));
    assert.ok(assets.some((asset) => asset.endsWith('.css')));
    for (const relative of [...new Set(assets), '/favicon.ico']) {
        const response = await fetch(new URL(relative, server.url), { signal: AbortSignal.timeout(5000) });
        assert.equal(response.status, 200, relative);
        assert.doesNotMatch(response.headers.get('content-type') || '', /text\/html/, relative);
        const expected = fs.readFileSync(path.join(root, 'out', relative.replace(/^\//, '')));
        assert.deepEqual(Buffer.from(await response.arrayBuffer()), expected, relative);
    }
});

test('static draft, invalid and retired URLs remain useful HTTP 404s', async () => {
    const slugs = ['royal-bank-of-canada', 'freelance', 'gusto-collective', 'aigniter-technology', 'cuhk'];
    const routes = ['/components', '/components/', '/components.html', '/work/unknown', '/work/not-royal-bank-of-canada-real', '/work/cuhk/extra', '/projects/sidan', '/missing.css'];
    for (const slug of slugs) routes.push(`/work/${slug}`, `/work/${slug}/`, `/work/${slug}.html`);
    for (const relative of routes) {
        const { response, body } = await page(relative);
        assert.equal(response.status, 404, relative);
        assert.match(body, /Nothing at this address/, relative);
        assert.match(body, /href="\/"/, relative);
        assert.doesNotMatch(body, /Role detail draft|Component review/, relative);
    }
});

test('static draft page-data URLs cannot expose archived role narratives', async () => {
    const build = JSON.parse(fs.readFileSync(path.join(root, 'out/index.html'), 'utf8').match(/<script id="__NEXT_DATA__"[^>]*>(.*?)<\/script>/s)[1]).buildId;
    for (const relative of ['components', 'work/royal-bank-of-canada', 'work/freelance', 'work/gusto-collective', 'work/aigniter-technology', 'work/cuhk']) {
        const { response, body } = await page(`/_next/data/${build}/${relative}.json`);
        assert.equal(response.status, 404, relative);
        assert.doesNotMatch(body, /Role detail draft|Component review/, relative);
    }
});
