const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

function assertToolchain(manifest, nodePin, nodeVersion, yarnVersion) {
    assert.match(manifest.packageManager || '', /^yarn@\d+\.\d+\.\d+$/, 'Use an exact Yarn packageManager version.');
    assert.equal(nodeVersion, nodePin.trim(), `Node must match .node-version (${nodePin.trim()}).`);
    assert.equal(yarnVersion.trim(), manifest.packageManager.slice(5), 'Yarn must match packageManager; do not migrate the lockfile.');
}

function assertStaticExport(root) {
    const output = path.join(root, 'out');
    assert.ok(fs.existsSync(output), 'Missing out/: run the static build before deployment.');
    assert.ok(!fs.lstatSync(output).isSymbolicLink(), 'The out/ directory must not be a symlink.');
    assert.ok(fs.statSync(output).isDirectory(), 'out/ must be a directory.');
    for (const name of ['index', '404', 'work', 'projects', 'contact']) {
        const filename = path.join(output, `${name}.html`);
        assert.ok(fs.existsSync(filename) && fs.statSync(filename).isFile() && fs.statSync(filename).size > 0, `Missing or empty out/${name}.html.`);
    }
    function visit(directory) {
        for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
            const filename = path.join(directory, entry.name);
            const relative = path.relative(output, filename).split(path.sep).join('/');
            assert.ok(!entry.isSymbolicLink(), `Static artifacts must not contain symlinks: ${relative}`);
            assert.ok(!/(?:^|\/)components(?:\/index)?\.(?:html|json)$/.test(relative)
                && !/(?:^|\/)work\/.*\.(?:html|json)$/.test(relative), `Draft output must not be exported: ${relative}`);
            if (entry.isDirectory()) visit(filename);
        }
    }
    visit(output);
}

function assertGitWhitespace(root) {
    for (const args of [['diff', '--check'], ['diff', '--cached', '--check']]) {
        try {
            execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: 'pipe' });
        } catch (error) {
            throw new Error(`Git whitespace check failed: ${error.stdout || error.message}`);
        }
    }
}

module.exports = { assertToolchain, assertStaticExport, assertGitWhitespace };
