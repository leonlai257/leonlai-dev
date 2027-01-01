const assert = require('node:assert/strict');
const test = require('node:test');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const net = require('node:net');

let baseUrl = process.env.SITE_BASE_URL;
let server;
let serverOutput = '';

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
    assert.ok(html.replace(/<[^>]*>/g, '').includes('Always curious about how things work.'), 'The approved homepage headline remains readable across styled lines.');
    assert.match(html, /<span>Always curious<\/span><em> about how things work\.<\/em>/, 'The second headline line uses the original accent emphasis.');
    assert.ok(html.replace(/<[^>]*>/g, '').includes('I build software and ask the important questions, even about the smallest things.'), 'The approved homepage introduction remains readable across styled lines.');
    assert.ok(/<span>I build software and ask the important questions,<\/span><span class="[^"]*leadAccent[^"]*"> even about the smallest things\.<\/span>/.test(html), 'The introduction breaks at the comma with an accented continuation.');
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
    assert.match(html, /Nothing at this address/);
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
    assert.match(html, /href="\/"/);
    assert.doesNotMatch(html, /review-role|Component review|What I worked on/);
});

test('unapproved role details return actual useful 404s', async () => {
    for (const [slug] of cvRoles) {
        const { response, html } = await page(`/work/${slug}`);
        assert.equal(response.status, 404, slug);
        assert.match(html, /Nothing at this address/);
        assert.doesNotMatch(html, /Role detail draft|What I worked on|Why it mattered/);
        assert.ok(html.includes('href="/"'), 'There is a way back to the portfolio.');
        assert.doesNotMatch(html.match(/<title>(.*?)<\/title>/s)?.[1] || '', /<!--/);
        assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
    }
});

test('unknown, nested, and retired project URLs return useful 404s', async () => {
    for (const path of ['/work/unknown', '/work/not-royal-bank-of-canada-real', '/work/royal-bank-of-canada/extra', '/projects/sidan', '/projects/application-engineering', '/projects/delivery-workflows']) {
        const { response, html } = await page(path);
        assert.equal(response.status, 404);
        assert.match(html, /Nothing at this address/);
    }
});

test('work index and direct contact URL remain usable', async () => {
    for (const path of ['/work', '/projects']) {
        const work = await page(path);
        assert.equal(work.response.status, 200);
        for (const [, employer, title, period] of cvRoles) {
            assert.ok(work.html.includes(employer));
            assert.ok(work.html.includes(title));
            assert.ok(work.html.includes(period));
        }
        assert.doesNotMatch(work.html, /href="\/work\/|Select an entry|↗/);
    }
    const contact = await page('/contact');
    assert.equal(contact.response.status, 200);
    assert.match(contact.html, /mailto:/);
});

test('homepage has a personal opening and native section navigation, not dashboard chrome', async () => {
    const { html } = await page('/');
    assert.ok(html.includes('id="intro"'), 'The personal opening is an addressable section.');
    assert.ok(html.includes('aria-label="Explore the portfolio"'), 'Text navigation belongs beneath the introduction.');
    for (const id of ['work', 'about', 'contact']) {
        assert.ok(html.includes(`href="#${id}"`), `The ${id} tab uses a native anchor.`);
    }
    assert.ok(html.includes('aria-label="On this page"'), 'Wide screens have a section rail.');
    assert.ok(!html.includes('<header'), 'The homepage does not have an application-style top header.');
    assert.ok(!html.includes('Engineering focus'), 'The capability side panel has been removed.');
});

test('the site ends with its content, without a global footer', async () => {
    for (const path of ['/', '/components', '/work/royal-bank-of-canada', '/contact']) {
        const { response, html } = await page(path);
        assert.equal(response.status, path === '/components' || path.startsWith('/work/') ? 404 : 200);
        assert.ok(!/<footer[\s>]/.test(html), `No footer should be rendered on ${path}.`);
        assert.ok(html.includes('noindex, nofollow'), 'Draft indexing restrictions remain in place.');
    }
});

const cvRoles = [
    ['royal-bank-of-canada', 'Royal Bank of Canada, Canada', 'Senior Full-Stack Developer', 'Sep 2024 - Present'],
    ['freelance', 'Freelance', 'Full-Stack Developer', 'Feb 2023 - Sep 2024'],
    ['gusto-collective', 'Gusto Collective', 'Full-Stack Developer', 'Oct 2022 - May 2023'],
    ['aigniter-technology', 'Aigniter Technology Limited', 'Software Engineer', 'Sep 2021 - Oct 2022'],
    ['cuhk', 'The Chinese University of Hong Kong', 'Mixed Reality Developer', 'Oct 2019 - Feb 2022'],
];

test('homepage work history matches the CV without descriptions or a duplicate experience section', async () => {
    const { html } = await page('/');
    const section = html.match(/<section id="work"[\s\S]*?<\/section>/)?.[0];
    assert.ok(section, 'The work section exists.');
    assert.equal((section.match(/<li[\s>]/g) || []).length, cvRoles.length);
    assert.doesNotMatch(section, /<a[\s>]|↗|role="link"|tabindex=/, 'Unavailable details have no link or arrow affordance.');
    let previousPosition = -1;
    for (const [slug, employer, title, period] of cvRoles) {
        const position = section.indexOf(employer);
        assert.ok(position > previousPosition, `${employer} follows CV order.`);
        previousPosition = position;
        assert.ok(section.includes(employer), `${employer} matches the CV.`);
        assert.ok(section.includes(title), `${title} matches the CV.`);
        assert.ok(section.includes(period), `${period} is preserved exactly.`);
    }
    assert.ok(!/<p[\s>]/.test(section), 'The work index has no job descriptions.');
    assert.ok(!/id="(?:experience|exploring)"/.test(html), 'Old standalone sections have been removed.');
    assert.ok(!html.includes('Always learning'), 'The rejected heading is gone.');
    assert.ok(!html.includes('Bio draft'), 'The approved personal story is no longer marked as unwritten.');
});

const approvedBio = [
    "Fun fact about me: I've been gaming since I was 3 — 3D Pinball on Windows XP was awesome. Having grown up playing video games, I became curious about how they were made and wanted to one day build my own. I eventually did that in high school, earning a merit award in a local game development competition with a game I built in Unity.",
    'I studied Financial Technology at university and worked on mixed reality applications in Unity before gradually finding my way into full-stack development.',
    'Earlier in my career, I explored the visual side of web development, building interactive web experiences and experimenting with 3D graphics. My focus has since shifted towards backend systems, databases, and infrastructure. I enjoy taking end-to-end technical ownership of what I build, from early technical decisions through to delivery.',
    'What has stayed consistent is my curiosity about how things work. I enjoy taking things apart, understanding the decisions behind them, and seeing how individual pieces come together.',
    'That curiosity extends beyond technology. Exploring storytelling and music production has given me a deeper appreciation for the craftsmanship behind my favourite books and music. Go listen to Moon Safari by Air.',
    "I've come to enjoy understanding how things work just as much as creating them.",
];

test('About renders the approved story verbatim on the homepage', async () => {
    for (const path of ['/']) {
        const { html } = await page(path);
        const section = html.match(/<section id="about"[\s\S]*?<\/section>/)?.[0];
        assert.ok(section, `About is available on ${path}.`);
        const paragraphs = [...section.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)]
            .map((match) => match[1].replace(/<[^>]*>/g, '').replace(/&#x27;/g, "'"));
        assert.deepEqual(paragraphs, approvedBio);
        assert.ok(section.includes('<em>Moon Safari</em>'), 'The album title retains its emphasis.');
        assert.ok(!section.includes('Bio draft') && !section.includes('Currently into'), 'Placeholder copy and the superseded interests list are removed.');
    }
});
