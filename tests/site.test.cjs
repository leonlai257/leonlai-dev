const assert = require('node:assert/strict');
const test = require('node:test');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const net = require('node:net');

let baseUrl = process.env.SITE_BASE_URL;
let server;
let serverOutput = '';

// Route identifiers are stable contracts; editorial copy is not.
const roleSlugs = ['royal-bank-of-canada', 'freelance', 'gusto-collective', 'aigniter-technology', 'cuhk'];

test.before(async () => {
    if (baseUrl) return;
    const reservation = net.createServer();
    reservation.listen(0, '127.0.0.1');
    await once(reservation, 'listening');
    const { port } = reservation.address();
    await new Promise((resolve) => reservation.close(resolve));
    baseUrl = `http://127.0.0.1:${port}`;
    server = spawn(process.execPath, [require.resolve('next/dist/bin/next'), 'start', '--hostname', '127.0.0.1', '--port', String(port)], { stdio: ['ignore', 'pipe', 'pipe'] });
    server.stdout.on('data', (chunk) => { serverOutput += chunk; });
    server.stderr.on('data', (chunk) => { serverOutput += chunk; });
    let spawnError;
    server.on('error', (error) => { spawnError = error; });
    for (let attempt = 0; attempt < 100; attempt++) {
        if (spawnError) throw spawnError;
        if (server.exitCode !== null) throw new Error(serverOutput);
        try {
            const response = await fetch(baseUrl, { signal: AbortSignal.timeout(1000) });
            if (response.ok) return;
        } catch { /* Wait for the production server to listen. */ }
        await new Promise((resolve) => setTimeout(resolve, 100));
    }
    throw new Error(`Production server did not become ready. Run yarn build first.\n${serverOutput}`);
});

test.after(async () => {
    if (server && server.exitCode === null) {
        const exited = once(server, 'exit');
        server.kill();
        await exited;
    }
});

async function page(path) {
    const response = await fetch(new URL(path, baseUrl));
    return { response, html: await response.text() };
}

test('homepage renders the rebuilt draft portfolio without the legacy shell', async () => {
    const { response, html } = await page('/');
    assert.equal(response.status, 200);
    assert.match(html, /id="intro"/);
    assert.match(html, /<p class="[^"]*headline[^"]*"><span>[^<]+<\/span><em>\s+[^<]+<\/em><\/p>/, 'The headline retains its two-level emphasis and word spacing.');
    assert.match(html, /<span>[^<]+<\/span><span class="[^"]*leadAccent[^"]*">\s+[^<]+<\/span>/, 'The introduction retains an accented continuation and word spacing.');
    assert.match(html, /noindex, nofollow/);
    assert.match(html, /href="#main-content"/);
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
    for (const id of ['work', 'about', 'contact']) {
        assert.match(html, new RegExp(`id="${id}"`));
    }
    assert.doesNotMatch(html, /fonts\.googleapis\.com|as-fade-in-item/);
});

test('unfinished component review is an actual useful 404', async () => {
    const { response, html } = await page('/components');
    assert.equal(response.status, 404);
    assert.match(html, /<h1\b[^>]*>[^<]+<\/h1>/);
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
    assert.match(html, /href="\/"/);
    assert.doesNotMatch(html, /review-role/);
});

test('unapproved role details return actual useful 404s', async () => {
    for (const slug of roleSlugs) {
        const { response, html } = await page(`/work/${slug}`);
        assert.equal(response.status, 404, slug);
        assert.match(html, /<h1\b[^>]*>[^<]+<\/h1>/);
        assert.ok(html.includes('href="/"'), 'There is a way back to the portfolio.');
        assert.doesNotMatch(html.match(/<title>(.*?)<\/title>/s)?.[1] || '', /<!--/);
        assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
    }
});

test('unknown, nested, and retired project URLs return useful 404s', async () => {
    for (const path of ['/work/unknown', '/work/not-royal-bank-of-canada-real', '/work/royal-bank-of-canada/extra', '/projects/sidan', '/projects/application-engineering', '/projects/delivery-workflows']) {
        const { response, html } = await page(path);
        assert.equal(response.status, 404);
        assert.match(html, /<h1\b[^>]*>[^<]+<\/h1>/);
    }
});

test('work index and direct contact URL remain usable', async () => {
    for (const path of ['/work', '/projects']) {
        const work = await page(path);
        assert.equal(work.response.status, 200);
        assert.equal((work.html.match(/<li\b/g) || []).length, roleSlugs.length);
        assert.doesNotMatch(work.html, /href="\/work\/|↗/);
    }
    const contact = await page('/contact');
    assert.equal(contact.response.status, 200);
    assert.match(contact.html, /mailto:/);
});

test('homepage has a personal opening and native section navigation, not dashboard chrome', async () => {
    const { html } = await page('/');
    assert.ok(html.includes('id="intro"'), 'The personal opening is an addressable section.');
    const navs = html.match(/<nav\b[^>]*>/g) || [];
    assert.equal(navs.length, 2, 'The opening navigation and section rail are present.');
    for (const nav of navs) assert.match(nav, /aria-label="[^"]+"/, 'Each navigation has a nonempty accessible label.');
    for (const id of ['work', 'about', 'contact']) {
        assert.ok(html.includes(`href="#${id}"`), `The ${id} tab uses a native anchor.`);
    }
    assert.match(html, /<nav\b[^>]*class="[^"]*rail[^"]*"/, 'Wide screens have a section rail.');
    assert.ok(!html.includes('<header'), 'The homepage does not have an application-style top header.');
});

test('the site ends with its content, without a global footer', async () => {
    for (const path of ['/', '/components', '/work/royal-bank-of-canada', '/contact']) {
        const { response, html } = await page(path);
        assert.equal(response.status, path === '/components' || path.startsWith('/work/') ? 404 : 200);
        assert.ok(!/<footer[\s>]/.test(html), `No footer should be rendered on ${path}.`);
        assert.ok(html.includes('noindex, nofollow'), 'Draft indexing restrictions remain in place.');
    }
});

test('homepage work history has noninteractive entries without descriptions or a duplicate experience section', async () => {
    const { html } = await page('/');
    const section = html.match(/<section id="work"[\s\S]*?<\/section>/)?.[0];
    assert.ok(section, 'The work section exists.');
    assert.equal((section.match(/<li[\s>]/g) || []).length, roleSlugs.length);
    assert.doesNotMatch(section, /<a[\s>]|↗|role="link"|tabindex=/, 'Unavailable details have no link or arrow affordance.');
    assert.ok(!/<p[\s>]/.test(section), 'The work index has no job descriptions.');
    assert.ok(!/id="(?:experience|exploring)"/.test(html), 'Old standalone sections have been removed.');
});

test('About renders body paragraphs and one two-line italic album caption on the homepage', async () => {
    const { html } = await page('/');
    const section = html.match(/<section id="about"[\s\S]*?<\/section>/)?.[0];
    assert.ok(section, 'About is available on the homepage.');
    const paragraphs = [...section.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)];
    assert.ok(paragraphs.length > 0, 'The story has body paragraphs.');
    assert.ok(paragraphs.every((match) => match[1].replace(/<[^>]*>/g, '').trim()), 'Every paragraph is nonempty.');
    assert.equal((section.match(/<figcaption>/g) || []).length, 1);
    assert.match(section, /<figcaption><em>[^<]+<br\s*\/>\s*<span class="[^"]*albumHighlight[^"]*">[^<]+<\/span>[^<]+<span class="[^"]*albumHighlight[^"]*">[^<]+<\/span><\/em><\/figcaption>/, 'The caption has two lines with highlighted album and artist names.');
});
