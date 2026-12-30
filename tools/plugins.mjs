// Reads every plugin's facts from the app's own registry into data/plugins.json, and says what changed. Run before
// tools/reference.mjs, after the app's plugins change:   node tools/plugins.mjs [path to open-cinecheck]
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const APP = resolve(process.argv[2] ?? '../open-cinecheck'), F = 'data/plugins.json';
// The app's own bundler puts the registry in one file, which stays inside the app's node_modules so its packages are found.
// (Its packages may stand a folder or more above it, as in a git worktree.)
let at = APP; while (!existsSync(`${at}/node_modules/rolldown`)) { if (at === dirname(at)) throw new Error(`Run npm install in ${APP} first.`); at = dirname(at); }
const { rolldown } = await import(pathToFileURL(`${at}/node_modules/rolldown/dist/index.mjs`).href);
const out = `${APP}/node_modules/.cache/docs-registry.mjs`;
const bundle = await rolldown({ input: `${APP}/src/plugins/registry.ts`, platform: 'node', external: (id) => !/^([./\\\\]|[A-Za-z]:)/.test(id), logLevel: 'silent' });
await bundle.write({ file: out, format: 'esm', codeSplitting: false });
const { PLUGINS } = await import(pathToFileURL(out).href + '?' + Date.now());
const old = JSON.parse(readFileSync(F, 'utf8')), was = (id) => old.find((x) => x.id === id);
const now = JSON.parse(JSON.stringify(PLUGINS.map((p) => ({
	id: p.id, name: p.name, description: p.description, category: p.category, bestFor: p.bestFor ?? [], adds: p.adds ?? [], worksWith: p.worksWith ?? [], menu: p.menu ?? [],
	settings: p.settings ?? [], fields: p.fields ?? [], permissions: p.permissions ?? [], events: p.events ?? [],
	pages: Object.entries(p.pages ?? {}).map(([key, g]) => ({ key, admin: !!g.admin, kiosk: !!g.kiosk, actions: Object.keys(g.actions ?? {}) })),
	public: Object.keys(p.public ?? {}), files: Object.keys(p.files ?? {}), kiosk: was(p.id)?.kiosk ?? [], email: !!p.email, payments: !!p.payments, signIn: !!p.signIn, hooks: Object.keys(p.hooks ?? {})
}))));
for (const n of now) {
	if (!was(n.id)) { console.log('new', n.id); continue; }
	for (const k of Object.keys(n)) if (JSON.stringify(n[k]) !== JSON.stringify(was(n.id)[k])) console.log(n.id, k, JSON.stringify(n[k]).slice(0, 200));
}
for (const o of old) if (!now.some((n) => n.id === o.id)) console.log('gone', o.id);
writeFileSync(F, JSON.stringify(now, null, 1) + '\n');
rmSync(out);
