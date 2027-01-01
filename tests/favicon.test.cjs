const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');

test('the shared document advertises the pinball favicon with raster fallbacks', () => {
    const document = fs.readFileSync(path.join(root, 'src/pages/_document.tsx'), 'utf8');
    for (const asset of ['/favicon.svg', '/favicon.ico', '/favicon-16x16.png', '/favicon-32x32.png']) {
        assert.ok(document.includes(`href="${asset}"`), `Missing favicon link: ${asset}`);
    }
    const svg = fs.readFileSync(path.join(root, 'public/favicon.svg'), 'utf8');
    assert.match(svg, /viewBox="0 0 64 64"/);
    assert.match(svg, /<circle\b/);
    for (const color of ['#111218', '#a49bff', '#f0eff5']) assert.ok(svg.includes(color));
    for (const size of [16, 32]) {
        const png = fs.readFileSync(path.join(root, `public/favicon-${size}x${size}.png`));
        assert.equal(png.subarray(1, 4).toString(), 'PNG');
        assert.equal(png.readUInt32BE(16), size);
        assert.equal(png.readUInt32BE(20), size);
    }
    const ico = fs.readFileSync(path.join(root, 'public/favicon.ico'));
    assert.equal(ico.readUInt16LE(2), 1);
    assert.equal(ico.readUInt16LE(4), 3);
    assert.deepEqual([0, 1, 2].map((i) => ico[6 + i * 16]), [16, 32, 48]);
});
