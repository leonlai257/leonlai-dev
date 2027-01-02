const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
const archive = 'docs/drafts/public-checkpoint';

function load(relative) {
    const filename = path.join(root, relative);
    const source = fs.readFileSync(filename, 'utf8');
    const output = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX } }).outputText;
    const module = { exports: {} };
    vm.runInNewContext(output, {
        module, exports: module.exports,
        require(specifier) {
            if (specifier.endsWith('.css')) return {};
            if (specifier.startsWith('@src/') || specifier.startsWith('.')) {
                const base = specifier.startsWith('@src/') ? path.join(root, specifier.replace('@src/', 'src/')) : path.resolve(path.dirname(filename), specifier);
                const target = [base, `${base}.tsx`, `${base}.ts`].find((candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile());
                assert.ok(target, `Resolve ${specifier}`);
                return load(path.relative(root, target));
            }
            return require(specifier);
        },
    }, { filename });
    return module.exports;
}

function files(directory) {
    return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
        const filename = path.join(directory, entry.name);
        return entry.isDirectory() ? files(filename) : [filename];
    });
}

function archivedExperience() {
    const filename = path.join(root, archive, 'src/content/experience.ts.txt');
    // Local reference material is ignored and is not required by a fresh checkout.
    if (!fs.existsSync(filename)) return [];
    const source = fs.readFileSync(filename, 'utf8');
    const module = { exports: {} };
    vm.runInNewContext(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, { module, exports: module.exports });
    return module.exports.experience;
}

function draftPhrases() {
    return archivedExperience().flatMap((role) => [role.context, ...role.contributions.flatMap((item) => [item.work, item.impact])]);
}

function assertNoDrafts(source, filename) {
    for (const phrase of draftPhrases()) {
        const variants = [phrase, JSON.stringify(phrase).slice(1, -1), phrase.replaceAll('&', '&amp;').replaceAll("'", '&#x27;')];
        assert.ok(!variants.some((variant) => source.includes(variant)), `Unapproved draft narrative found in ${filename}`);
    }
    assert.doesNotMatch(source, /Role detail draft|Component review|Design workspace \/ v0\.3/, filename);
}

test('public experience data contains only the five CV header fields', () => {
    const publicRoles = load('src/content/experience.ts').experience;
    assert.equal(publicRoles.length, 5);
    assert.deepEqual(Array.from(publicRoles, ({ slug }) => slug), ['royal-bank-of-canada', 'freelance', 'gusto-collective', 'aigniter-technology', 'cuhk']);
    for (const role of publicRoles) assert.deepEqual(Object.keys(role).sort(), ['employer', 'period', 'slug', 'title']);
    const archived = archivedExperience();
    if (archived.length) {
        assert.deepEqual(JSON.parse(JSON.stringify(publicRoles)), JSON.parse(JSON.stringify(archived.map(({ slug, employer, title, period }) => ({ slug, employer, title, period })))));
    }
});

test('draft routes generate no role paths and always return notFound', async () => {
    const role = load('src/pages/work/[slug].tsx');
    assert.deepEqual(JSON.parse(JSON.stringify(await role.getStaticPaths({}))), { paths: [], fallback: false });
    for (const { slug } of load('src/content/experience.ts').experience) {
        assert.deepEqual(JSON.parse(JSON.stringify(await role.getStaticProps({ params: { slug } }))), { notFound: true });
    }
    const review = load('src/pages/components.tsx');
    assert.deepEqual(JSON.parse(JSON.stringify(await review.getStaticProps({}))), { notFound: true });
});

test('runtime imports from every page exclude archived narratives and review UI', () => {
    const visited = new Set();
    function visit(filename) {
        if (visited.has(filename)) return;
        visited.add(filename);
        assert.ok(!filename.startsWith(path.join(root, 'docs') + path.sep), 'Local docs cannot be a runtime dependency.');
        const source = fs.readFileSync(filename, 'utf8');
        assertNoDrafts(source, path.relative(root, filename));
        const syntax = ts.createSourceFile(filename, source, ts.ScriptTarget.Latest, true);
        for (const node of syntax.statements) {
            if (!(ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) || !node.moduleSpecifier) continue;
            if (node.isTypeOnly || node.importClause?.isTypeOnly) continue;
            const specifier = node.moduleSpecifier.text;
            if (!specifier.startsWith('.') && !specifier.startsWith('@src/')) continue;
            const base = specifier.startsWith('@src/') ? path.join(root, 'src', specifier.slice(5)) : path.resolve(path.dirname(filename), specifier);
            const target = [base, `${base}.tsx`, `${base}.ts`, path.join(base, 'index.tsx'), path.join(base, 'index.ts')].find((candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile());
            assert.ok(target, `Resolve ${specifier}`);
            if (/\.(tsx?|css)$/.test(target)) visit(target);
        }
    }
    for (const filename of files(path.join(root, 'src/pages')).filter((filename) => /\.tsx?$/.test(filename))) visit(filename);
});

test('archived source is complete and byte-for-byte verified by its manifest', { skip: process.env.VERIFY_LOCAL_DRAFT_ARCHIVE !== '1' && 'Optional local docs: set VERIFY_LOCAL_DRAFT_ARCHIVE=1 to check archive integrity.' }, () => {
    const crypto = require('node:crypto');
    const directory = path.join(root, archive);
    const manifest = JSON.parse(fs.readFileSync(path.join(directory, 'manifest.json'), 'utf8'));
    assert.equal(manifest.roles, 5);
    assert.equal(manifest.contributions, 11);
    assert.equal(manifest.files.length, 12);
    for (const entry of manifest.files) {
        assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(directory, entry.archive))).digest('hex'), entry.sha256, entry.source);
    }
});

test('built public JS, HTML, JSON and source maps exclude draft narratives', { skip: !process.env.DRAFT_ARTIFACT_ROOTS && 'Set DRAFT_ARTIFACT_ROOTS=.next/static,out after a clean build/export.' }, () => {
    const roots = process.env.DRAFT_ARTIFACT_ROOTS.split(',');
    let inspected = 0;
    for (const relative of roots) {
        const directory = path.resolve(root, relative);
        assert.ok(fs.existsSync(directory), `Required artifact root: ${relative}`);
        for (const filename of files(directory).filter((filename) => /\.(?:js|html|json|map)$/.test(filename))) {
            assertNoDrafts(fs.readFileSync(filename, 'utf8'), path.relative(root, filename));
            inspected++;
        }
    }
    assert.ok(inspected > 0, 'Actually inspected public artifacts.');
});
