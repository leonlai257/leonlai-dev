const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { assertToolchain, assertStaticExport, assertGitWhitespace } = require('../scripts/ci-utils.cjs');

function fixture(t) {
    const parent = path.resolve(__dirname, '../.wrangler');
    fs.mkdirSync(parent, { recursive: true });
    const root = fs.mkdtempSync(path.join(parent, 'ci-fixture-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    return root;
}

function exportPages(root) {
    fs.mkdirSync(path.join(root, 'out'), { recursive: true });
    for (const name of ['index', '404', 'work', 'projects', 'contact']) {
        fs.writeFileSync(path.join(root, 'out', `${name}.html`), '<!doctype html>');
    }
}

const manifest = { packageManager: 'yarn@1.22.22' };

test('the default deployment build includes the static export', () => {
    const { scripts } = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../package.json'), 'utf8'));
    assert.equal(scripts.build, scripts['build:static'], 'Cloudflare may use the default build; it must generate out/.');
    assert.match(scripts.build, /next build\s*&&\s*next export/);
    assert.equal(scripts['build:server'], 'next build');
});

test('CI accepts the exact repository Node and Yarn pins', () => {
    assert.doesNotThrow(() => assertToolchain(manifest, '22.23.5\n', '22.23.5', '1.22.22'));
});

test('CI rejects a different Node version before installing', () => {
    assert.throws(() => assertToolchain(manifest, '22.23.5', '24.22.1', '1.22.22'), /Node/);
});

test('CI rejects Yarn migration and unpinned package-manager versions', () => {
    assert.throws(() => assertToolchain(manifest, '22.23.5', '22.23.5', '4.18.1'), /Yarn/);
    assert.throws(() => assertToolchain({ packageManager: 'yarn@^1' }, '22.23.5', '22.23.5', '1.22.22'), /exact/);
});

test('CI rejects the missing export that previously broke deployment', (t) => {
    assert.throws(() => assertStaticExport(fixture(t)), /out/);
});

test('CI accepts the complete public export', (t) => {
    const root = fixture(t);
    exportPages(root);
    assert.doesNotThrow(() => assertStaticExport(root));
});

test('CI rejects an export missing its useful 404 page', (t) => {
    const root = fixture(t);
    exportPages(root);
    fs.unlinkSync(path.join(root, 'out/404.html'));
    assert.throws(() => assertStaticExport(root), /404\.html/);
});

test('CI rejects exported draft role and component pages', (t) => {
    for (const relative of ['components.html', 'work/cuhk.html', '_next/data/build/components.json', '_next/data/build/work/cuhk.json']) {
        const root = fixture(t);
        exportPages(root);
        const target = path.join(root, 'out', relative);
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(target, '{}');
        assert.throws(() => assertStaticExport(root), /draft/i, relative);
    }
});

test('CI rejects symlinked export directories', (t) => {
    const root = fixture(t);
    const target = fixture(t);
    exportPages(target);
    fs.symlinkSync(path.join(target, 'out'), path.join(root, 'out'), 'dir');
    assert.throws(() => assertStaticExport(root), /symlink/i);
});

test('the PR workflow uses Linux and the same non-deploying verification entrypoint', () => {
    const workflow = fs.readFileSync(path.resolve(__dirname, '../.github/workflows/verify.yml'), 'utf8');
    assert.match(workflow, /pull_request:/);
    assert.match(workflow, /runs-on: ubuntu-24\.04/);
    assert.match(workflow, /node-version-file: \.node-version/);
    assert.match(workflow, /persist-credentials: false/);
    assert.match(workflow, /contents: read/);
    assert.match(workflow, /run: corepack yarn verify:ci/);
    assert.doesNotMatch(workflow, /pull_request_target|secrets\.|wrangler deploy|contents: write/);
});

test('CI rejects whitespace staged in the index even when the working tree matches it', (t) => {
    const root = fixture(t);
    execFileSync('git', ['init', '--quiet'], { cwd: root });
    fs.writeFileSync(path.join(root, 'example.txt'), 'staged trailing space \n');
    execFileSync('git', ['add', '--', 'example.txt'], { cwd: root });
    assert.throws(() => assertGitWhitespace(root), /trailing whitespace/);
});

test('CI accepts clean staged and unstaged content without altering the index', (t) => {
    const root = fixture(t);
    execFileSync('git', ['init', '--quiet'], { cwd: root });
    fs.writeFileSync(path.join(root, 'example.txt'), 'clean\n');
    execFileSync('git', ['add', '--', 'example.txt'], { cwd: root });
    const before = fs.readFileSync(path.join(root, '.git/index'));
    assert.doesNotThrow(() => assertGitWhitespace(root));
    assert.deepEqual(fs.readFileSync(path.join(root, '.git/index')), before);
});
