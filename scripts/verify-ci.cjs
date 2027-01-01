const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync, execFileSync } = require('node:child_process');
const { assertToolchain, assertStaticExport, assertGitWhitespace } = require('./ci-utils.cjs');

const root = path.resolve(__dirname, '..');
const env = { ...process.env, CI: 'true', NEXT_TELEMETRY_DISABLED: '1', WRANGLER_SEND_METRICS: 'false', WRANGLER_LOG_PATH: path.join(root, '.wrangler/logs') };
// CI always owns its test servers; never silently exercise a supplied remote URL.
delete env.SITE_BASE_URL;
for (const key of Object.keys(env)) {
    if (/^(?:CLOUDFLARE_|CF_)/.test(key)) delete env[key];
}

function run(command, args) {
    console.log(`\n> ${command} ${args.join(' ')}`);
    const result = spawnSync(command, args, { cwd: root, env, stdio: 'inherit' });
    if (result.error) throw result.error;
    assert.equal(result.status, 0, `${command} ${args.join(' ')} failed${result.signal ? ` (${result.signal})` : ''}.`);
}

try {
    const manifest = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
    const nodePin = fs.readFileSync(path.join(root, '.node-version'), 'utf8');
    const yarnVersion = execFileSync('corepack', ['yarn', '--version'], { cwd: root, env, encoding: 'utf8' });
    assertToolchain(manifest, nodePin, process.versions.node, yarnVersion);
    const lock = fs.readFileSync(path.join(root, 'yarn.lock'));
    run('corepack', ['yarn', 'install', '--frozen-lockfile', '--non-interactive', '--production=false']);
    assert.ok(lock.equals(fs.readFileSync(path.join(root, 'yarn.lock'))), 'Installation changed yarn.lock.');
    run('corepack', ['yarn', 'lint']);
    run('corepack', ['yarn', 'typecheck']);

    // Only remove ignored generated directories, never source or symlink targets.
    for (const name of ['.next', 'out']) {
        const directory = path.join(root, name);
        assert.equal(execFileSync('git', ['ls-files', '--', name], { cwd: root, encoding: 'utf8' }).trim(), '', `${name} contains tracked files.`);
        execFileSync('git', ['check-ignore', '--no-index', `${name}/`], { cwd: root, stdio: 'pipe' });
        if (fs.existsSync(directory) || fs.lstatSync(directory, { throwIfNoEntry: false })) {
            assert.ok(fs.lstatSync(directory).isDirectory() && !fs.lstatSync(directory).isSymbolicLink(), `Refusing to remove non-directory or symlink ${name}.`);
            fs.rmSync(directory, { recursive: true });
        }
    }
    run('corepack', ['yarn', 'build:static']);
    assertStaticExport(root);
    env.DRAFT_ARTIFACT_ROOTS = '.next/static,out';
    run('corepack', ['yarn', 'test']);
    run('corepack', ['yarn', 'deploy:dry-run']);
    assert.ok(lock.equals(fs.readFileSync(path.join(root, 'yarn.lock'))), 'Verification changed yarn.lock.');
    assertGitWhitespace(root);
    console.log('\nCI verification passed. No deployment was performed.');
} catch (error) {
    console.error(`\nCI verification failed: ${error.message}`);
    process.exitCode = 1;
}
