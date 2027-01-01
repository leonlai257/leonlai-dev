const { spawn } = require('node:child_process');
const { once } = require('node:events');
const net = require('node:net');
const path = require('node:path');

async function startStaticServer(root) {
    const reservation = net.createServer();
    reservation.listen(0, '127.0.0.1');
    await once(reservation, 'listening');
    const port = reservation.address().port;
    await new Promise((resolve, reject) => reservation.close((error) => error ? reject(error) : resolve()));
    const url = `http://127.0.0.1:${port}`;
    const wrangler = path.join(path.dirname(require.resolve('wrangler/package.json')), 'bin/wrangler.js');
    const env = { ...process.env, CI: 'true', WRANGLER_SEND_METRICS: 'false', WRANGLER_LOG_PATH: path.join(root, '.wrangler/logs') };
    for (const key of Object.keys(env)) {
        if (/^(?:CLOUDFLARE_|CF_)/.test(key)) delete env[key];
    }
    const server = spawn(process.execPath, [wrangler, 'dev', '--local', '--ip', '127.0.0.1', '--port', String(port), '--inspector-port', '0', '--show-interactive-dev-session=false', '--persist-to', '.wrangler/ci-state'], {
        cwd: root,
        env,
        detached: process.platform !== 'win32',
        stdio: ['ignore', 'pipe', 'pipe'],
    });
    let output = '';
    let spawnError;
    server.stdout.on('data', (chunk) => { output = (output + chunk).slice(-20000); });
    server.stderr.on('data', (chunk) => { output = (output + chunk).slice(-20000); });
    server.on('error', (error) => { spawnError = error; });

    const signalHandlers = new Map();
    let interrupted = false;
    let stopping;
    function stop() {
        return stopping ||= stopOwnedGroup().finally(() => {
            for (const [signal, handler] of signalHandlers) process.removeListener(signal, handler);
        });
    }

    async function stopOwnedGroup() {
        if (!server.pid) return;
        const signalGroup = (signal) => {
            try {
                if (process.platform === 'win32') {
                    if (server.exitCode !== null || server.signalCode !== null) return false;
                    return server.kill(signal);
                }
                // The detached wrapper's PID is our owned PGID, even after it exits.
                process.kill(-server.pid, signal);
                return true;
            } catch (error) {
                if (error.code !== 'ESRCH') throw error;
                return false;
            }
        };
        const waitForGroup = async () => {
            const deadline = Date.now() + 5000;
            while (signalGroup(0)) {
                if (Date.now() >= deadline) return false;
                await new Promise((resolve) => setTimeout(resolve, 25));
            }
            return true;
        };
        signalGroup('SIGTERM');
        if (!(await waitForGroup())) {
            signalGroup('SIGKILL');
            if (!(await waitForGroup())) throw new Error(`Owned static server process group did not exit: ${server.pid}`);
        }
        // TCP refusal, not a fetch timeout/HTTP error, proves the listener is closed.
        for (let attempt = 0; attempt < 20; attempt++) {
            const closed = await new Promise((resolve, reject) => {
                const socket = net.connect({ host: '127.0.0.1', port });
                const finish = (value) => { socket.destroy(); resolve(value); };
                socket.once('connect', () => finish(false));
                socket.once('error', (error) => {
                    socket.destroy();
                    if (error.code === 'ECONNREFUSED') resolve(true);
                    else reject(error);
                });
                socket.setTimeout(200, () => finish(false));
            });
            if (closed) return;
            await new Promise((resolve) => setTimeout(resolve, 50));
        }
        throw new Error(`Owned static server still listens after shutdown: ${url}`);
    }

    for (const [signal, exitCode] of [['SIGINT', 130], ['SIGTERM', 143]]) {
        const handler = () => {
            if (interrupted) return;
            interrupted = true;
            stop().catch((error) => console.error(error.message)).finally(() => process.exit(exitCode));
        };
        signalHandlers.set(signal, handler);
        process.on(signal, handler);
    }

    try {
        for (let attempt = 0; attempt < 150; attempt++) {
            if (spawnError) throw spawnError;
            if (server.exitCode !== null || server.signalCode !== null) throw new Error(`Local Wrangler exited.\n${output}`);
            try {
                const response = await fetch(url, { signal: AbortSignal.timeout(500) });
                if (response.ok && (await response.text()).includes('id="intro"')) return { url, stop };
            } catch { /* Wait for the owned local runtime, never a remote URL. */ }
            await new Promise((resolve) => setTimeout(resolve, 100));
        }
        throw new Error(`Local Wrangler did not become ready.\n${output}`);
    } catch (error) {
        await stop();
        throw error;
    }
}

module.exports = { startStaticServer };
