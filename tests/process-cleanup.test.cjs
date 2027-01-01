const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const net = require('node:net');
const path = require('node:path');
const vm = require('node:vm');
const { createRequire } = require('node:module');
const { spawn } = require('node:child_process');
const { once } = require('node:events');

const root = path.resolve(__dirname, '..');
const helperPath = path.join(__dirname, 'helpers/static-server.cjs');
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitFor(check, message, timeout = 8000) {
    const deadline = Date.now() + timeout;
    while (Date.now() < deadline) {
        if (await check()) return;
        await delay(25);
    }
    assert.fail(message);
}

function listening(port) {
    return new Promise((resolve) => {
        const socket = net.connect({ host: '127.0.0.1', port });
        const finish = (open) => { socket.destroy(); resolve(open); };
        socket.once('connect', () => finish(true));
        socket.once('error', () => finish(false));
        socket.setTimeout(200, () => finish(true));
    });
}

// Substitute only Wrangler's entrypoint; exercise the actual helper and real OS processes.
function loadHelper(directory) {
    const realRequire = createRequire(helperPath);
    const fixtureRequire = (name) => realRequire(name);
    fixtureRequire.resolve = (name) => name === 'wrangler/package.json'
        ? path.join(directory, 'package.json') : realRequire.resolve(name);
    const module = { exports: {} };
    vm.runInThisContext(`(function(require, module, exports) {\n${fs.readFileSync(helperPath, 'utf8')}\n})`, { filename: helperPath })(fixtureRequire, module, module.exports);
    return module.exports;
}

async function fixture(t, { ignoreTerm, exitBeforeStop, signalOwner = false }) {
    fs.mkdirSync(path.join(root, '.wrangler'), { recursive: true });
    const directory = fs.mkdtempSync(path.join(root, '.wrangler/process-cleanup-'));
    const statePath = path.join(directory, 'state.json');
    const exitPath = path.join(directory, 'exit');
    let state;
    let owner;
    t.after(async () => {
        if (owner) {
            const exited = owner.exitCode !== null || owner.signalCode !== null ? Promise.resolve() : once(owner, 'exit');
            try { process.kill(-owner.pid, 'SIGKILL'); } catch (error) { if (error.code !== 'ESRCH') throw error; }
            await exited;
        }
        if (!state && fs.existsSync(statePath)) state = JSON.parse(fs.readFileSync(statePath, 'utf8'));
        if (state) {
            try { process.kill(-state.wrapper, 'SIGKILL'); } catch (error) { if (error.code !== 'ESRCH') throw error; }
            await waitFor(async () => !(await listening(state.port)), 'fixture listener survived emergency cleanup');
        }
        fs.rmSync(directory, { recursive: true, force: true });
    });
    fs.mkdirSync(path.join(directory, 'bin'));
    fs.writeFileSync(path.join(directory, 'bin/wrangler.js'), `
        const { spawn } = require('node:child_process');
        const fs = require('node:fs');
        const port = Number(process.argv[process.argv.indexOf('--port') + 1]);
        const child = spawn(process.execPath, ['-e', ${JSON.stringify(`
            const fs = require('node:fs');
            ${ignoreTerm ? `process.on('SIGTERM', () => fs.writeFileSync(${JSON.stringify(path.join(directory, 'term'))}, 'received'));` : ''}
            require('node:http').createServer((req, res) => res.end('<main id="intro">fixture</main>')).listen(${0} || Number(process.argv[1]), '127.0.0.1', () => {
                fs.writeFileSync(${JSON.stringify(statePath)}, JSON.stringify({ wrapper: process.ppid, child: process.pid, port: Number(process.argv[1]) }));
            });
        `)}, String(port)], { stdio: 'ignore' });
        child.unref();
        setInterval(() => { if (fs.existsSync(${JSON.stringify(exitPath)})) process.exit(0); }, 10);
    `);
    let server;
    if (signalOwner) {
        const readyPath = path.join(directory, 'owner-ready');
        owner = spawn(process.execPath, ['-e', `
            const fs = require('node:fs');
            const path = require('node:path');
            const vm = require('node:vm');
            const { createRequire } = require('node:module');
            const helperPath = ${JSON.stringify(helperPath)};
            (${loadHelper.toString()})(${JSON.stringify(directory)}).startStaticServer(${JSON.stringify(root)}).then(() => {
                fs.writeFileSync(${JSON.stringify(readyPath)}, 'ready');
                setInterval(() => {}, 1000);
            }).catch((error) => { console.error(error); process.exit(1); });
        `], { detached: true, stdio: 'ignore' });
        await waitFor(() => fs.existsSync(readyPath), 'owner did not start its server');
    } else {
        const { startStaticServer } = loadHelper(directory);
        server = await startStaticServer(root);
    }
    state = JSON.parse(fs.readFileSync(statePath, 'utf8'));
    assert.equal(await listening(state.port), true, 'descendant owns a live listener');
    if (exitBeforeStop) {
        fs.writeFileSync(exitPath, 'exit');
        await waitFor(() => {
            try { process.kill(state.wrapper, 0); return false; } catch (error) { if (error.code === 'ESRCH') return true; throw error; }
        }, 'wrapper did not exit');
        assert.equal(await listening(state.port), true, 'listener must survive wrapper exit to reproduce the bug');
    }
    return { server, state, directory, owner };
}

for (const scenario of [
    { name: 'cleanup closes a surviving descendant listener after its wrapper already exited', ignoreTerm: false, exitBeforeStop: true },
    { name: 'cleanup escalates for a SIGTERM-ignoring descendant after its wrapper already exited', ignoreTerm: true, exitBeforeStop: true },
    { name: 'wrapper exit during cleanup does not cancel descendant SIGKILL escalation', ignoreTerm: true, exitBeforeStop: false },
]) {
    test(scenario.name, { skip: process.platform === 'win32', timeout: 20000 }, async (t) => {
        const { server, state, directory } = await fixture(t, scenario);
        await server.stop();
        assert.equal(await listening(state.port), false, 'owned descendant listener remains open after stop');
        if (scenario.ignoreTerm) assert.ok(fs.existsSync(path.join(directory, 'term')), 'descendant received SIGTERM before escalation');
        await server.stop(); // Cleanup is safe to repeat.
    });
}

for (const [signal, exitCode] of [['SIGINT', 130], ['SIGTERM', 143]]) {
    test(`${signal} cleans the owned server before the owner exits nonzero`, { skip: process.platform === 'win32', timeout: 20000 }, async (t) => {
        const { owner, state } = await fixture(t, { ignoreTerm: false, exitBeforeStop: false, signalOwner: true });
        const exited = once(owner, 'exit');
        owner.kill(signal);
        await exited;
        assert.equal(await listening(state.port), false, 'interrupted owner left its server listening');
        assert.equal(owner.exitCode, exitCode, 'interruption must not report a successful exit');
    });
}
