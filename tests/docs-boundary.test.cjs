const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

test('public disclosure checks run in a checkout without local docs', () => {
    const root = path.resolve(__dirname, '..');
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-without-docs-'));
    try {
        fs.cpSync(path.join(root, 'src'), path.join(directory, 'src'), { recursive: true });
        fs.mkdirSync(path.join(directory, 'tests'));
        fs.copyFileSync(path.join(__dirname, 'draft-exposure.test.cjs'), path.join(directory, 'tests/draft-exposure.test.cjs'));
        fs.symlinkSync(path.join(root, 'node_modules'), path.join(directory, 'node_modules'), 'dir');
        const env = { ...process.env };
        delete env.NODE_TEST_CONTEXT;
        delete env.VERIFY_LOCAL_DRAFT_ARCHIVE;
        if (env.DRAFT_ARTIFACT_ROOTS) {
            env.DRAFT_ARTIFACT_ROOTS = env.DRAFT_ARTIFACT_ROOTS.split(',').map((entry) => path.resolve(root, entry)).join(',');
        }
        const result = spawnSync(process.execPath, ['--test', 'tests/draft-exposure.test.cjs'], {
            cwd: directory, env, encoding: 'utf8', timeout: 30000,
        });
        assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`);
        assert.match(result.stdout, /public experience data contains only/);
    } finally {
        fs.rmSync(directory, { recursive: true, force: true });
    }
});
