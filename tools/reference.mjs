// Writes what can be looked up, from the app itself: each plugin's facts and settings (docs/_gen/), the reference
// pages, and the plugin contract. Run it after the app changes:
//   node tools/reference.mjs [path to open-cinecheck]
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, copyFileSync } from 'node:fs';
import { join, posix, relative } from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';

import { APP } from './app.mjs';
const REPO = 'https://github.com/lovelacecreativeco/open-cinecheck';
const plugins = JSON.parse(readFileSync('data/plugins.json', 'utf8'));
const byId = Object.fromEntries(plugins.map((p) => [p.id, p]));
const words = (s) => String(s ?? '').replaceAll('{borrower}', 'Customer').replaceAll('{borrowers}', 'Customers');
/** Safe in an MDX table cell. */
// An address with a part to fill in (https://…<this app’s address>…) is code, not a link.
const cell = (s) => words(s).replace(/https?:\/\/(?:[^\s<]*<[^>]*>)+\S*/g, (u) => '\u0001' + u + '\u0001').replace(/[{}<>]/g, (c) => ({ '{': '&#123;', '}': '&#125;', '<': '&lt;', '>': '&gt;' })[c]).replaceAll('|', '\\|').replace(/\s*\n\s*/g, ' ').replace(/\u0001([^\u0001]*)\u0001/g, (_, u) => '<code>' + u.replace('://', '&#58;//') + '</code>');
const AUD = { everyone: 'everyone', education: 'schools', 'high-school': 'high schools', 'higher-ed': 'colleges', rental: 'rental houses' };
const audience = (p) => (p.bestFor.includes('everyone') || !p.bestFor.length ? 'everyone' : (p.bestFor.includes('education') ? p.bestFor.filter((a) => a === 'education' || a === 'rental') : p.bestFor).map((a) => AUD[a]).join(', '));
const RECORD = { model: 'models', kit_model: 'kit models', item: 'items', borrower: 'people' };

function start(s) {
	if (s.type === 'secret') return 'Empty (kept encrypted)';
	if (s.type === 'boolean') return s.default ? 'On' : 'Off';
	if (s.options) return cell(s.options.find((o) => o.value === s.default)?.label ?? 'Not chosen');
	if (s.default === '' || s.default == null) return 'Empty';
	const d = String(s.default);
	return cell(d.length > 60 ? d.slice(0, 57) + '…' : d);
}
function takes(s) {
	const bits = [];
	if (s.options) bits.push(s.options.length > 8 ? `One of ${s.options.length} choices` : 'Choices: ' + s.options.map((o) => o.label).join('; '));
	else if (s.type === 'number') bits.push(s.min != null && s.max != null ? `${s.min} to ${s.max.toLocaleString('en-US')}${s.decimals ? `, up to ${s.decimals} decimals` : ''}` : 'A number');
	else if (s.type === 'monthday') bits.push('A month and day');
	if (s.required) bits.push('needed');
	return bits.length ? `${bits.join('; ')}. ` : '';
}
const settingRows = (p) => p.settings.map((s) => `| ${cell(s.label)} | ${start(s)} | ${cell(takes(s) + (s.hint ?? ''))} |`).join('\n');

mkdirSync('docs/_gen', { recursive: true });
for (const p of plugins) {
	const menu = p.menu.map((m) => words(m.label));
	const facts = [`<li><b>Good for</b> ${audience(p)}</li>`, `<li><b>In the menu</b> ${menu.length ? cell(menu.join(', ')) : 'nothing: open it from Settings'}</li>`, p.settings.length ? `<li><b>Settings</b> <a href="#settings">${p.settings.length}</a></li>` : '<li><b>Settings</b> none</li>'];
	writeFileSync(`docs/_gen/facts-${p.id}.mdx`, `<ul className="factline">${facts.join('')}</ul>\n`);
	const out = [];
	if (p.settings.length) {
		out.push(`Change these under **Settings → Plugins → ${words(p.name)}** (or its card on Settings).`, '', `<Shot name="plugin-settings/${p.id}" alt="The settings page of ${words(p.name)}" />`, '', '| Setting | Starts as | What it does |', '| --- | --- | --- |', settingRows(p), '');
	} else out.push('This plugin has nothing to set: install it and use it.', '');
	if (p.fields.length) out.push('### What it adds to a record', '', '| Box | On | What it is |', '| --- | --- | --- |', ...p.fields.map((f) => `| ${cell(f.label)} | ${f.on.map((o) => RECORD[o]).join(', ')} | ${cell(f.hint ?? '')} |`), '', 'Each is also in “Change several at once” on the list, and a column of its spreadsheet.', '');
	if (p.permissions.length) out.push('### Permissions it adds', '', ...p.permissions.map((q) => `- **${cell(q.label)}**: ${cell(q.hint ?? '')}`), '');
	writeFileSync(`docs/_gen/settings-${p.id}.mdx`, out.join('\n'));
	const works = p.worksWith.filter((w) => byId[w.id]);
	writeFileSync(`docs/_gen/works-${p.id}.mdx`, works.length ? works.map((w) => `- **[${words(byId[w.id].name)}](/docs/plugins/${w.id})**: ${cell(w.line).replace(/\.$/, '')}.`).join('\n') + '\n' : 'It works alone and needs no other plugin.\n');
}

// The list of every plugin, by kind.
const ORDER = ['Checkout', 'Agreements', 'People', 'Spaces', 'Reports', 'Gear care', 'Business', 'Connections', 'Other'];
const kinds = ORDER.filter((k) => plugins.some((p) => p.category === k));
const KIND = { Checkout: 'Checking gear out', Other: 'Searching', People: 'People', Spaces: 'Rooms, labs and vehicles', 'Gear care': 'Looking after the gear', Business: 'Business', Connections: 'Connections', Reports: 'Reports', Agreements: 'Agreements' };
writeFileSync('docs/_gen/plugin-list.mdx', kinds.map((k) => `### ${KIND[k] ?? k}\n\n| Plugin | What it does | Good for |\n| --- | --- | --- |\n${plugins.filter((p) => p.category === k).map((p) => `| [${words(p.name)}](/docs/plugins/${p.id}) | ${cell(p.description)} | ${audience(p)} |`).join('\n')}\n`).join('\n'));

mkdirSync('docs/reference', { recursive: true });
const head = (title, description, extra = '') => `---\ntitle: ${title}\ndescription: ${JSON.stringify(description)}\n${extra}---\n\n`;
const withSettings = plugins.filter((p) => p.settings.length);
writeFileSync('docs/reference/settings.mdx', head('Every plugin setting', 'Each setting of each plugin, what it starts as and what it does.', 'toc_max_heading_level: 2\n') +
	`Every setting a plugin has: ${plugins.reduce((n, p) => n + p.settings.length, 0)} of them, on ${withSettings.length} plugins. A plugin's settings are under **Settings → Plugins**, on its own page. The app's own settings are on [Settings](/docs/settings/overview).\n\n` +
	withSettings.map((p) => `## ${words(p.name)}\n\n[About ${words(p.name)}](/docs/plugins/${p.id})\n\n| Setting | Starts as | What it does |\n| --- | --- | --- |\n${settingRows(p)}\n`).join('\n'));

const events = plugins.filter((p) => p.events.length);
writeFileSync('docs/_gen/events.mdx', `| Event | Sent when | Plugin |\n| --- | --- | --- |\n${events.flatMap((p) => p.events.map((e) => `| \`${p.id}.${e.type}\` | ${cell(e.label.replace(/ \([^)]*plugin\)$/, ''))} | [${words(p.name)}](/docs/plugins/${p.id}) |`)).join('\n')}\n`);

const hooks = {};
for (const p of plugins) for (const h of p.hooks) (hooks[h] ??= []).push(p);
writeFileSync('docs/_gen/hooks.mdx', `| Hook | Plugins that use it |\n| --- | --- |\n${Object.keys(hooks).sort().map((h) => `| \`${h}\` | ${hooks[h].slice(0, 5).map((p) => `[${words(p.name)}](${REPO}/tree/main/src/plugins/${p.id})`).join(', ')}${hooks[h].length > 5 ? ` and ${hooks[h].length - 5} more` : ''} |`).join('\n')}\n`);

// The one page the app's repository keeps: the plugin contract, which the app shows under Settings → Plugins too. Every other
// page is written here. Copied as it is; its links to this site lose the address, those to a file go to the source.
const CONTRACT = 'src/lib/plugin-api.md';
const contract = readFileSync(join(APP, CONTRACT), 'utf8').replace(/\r\n/g, '\n');
let page = contract.replace(/^# .*\n+/, '').replaceAll('](https://opencinecheck.com/docs', '](/docs');
// GitHub's notes ("> [!WARNING]") are this site's own.
page = page.replace(/^> \[!(\w+)\]\n((?:>.*\n?)+)/gm, (m, k, body) => `:::${{ important: 'info', caution: 'danger' }[k.toLowerCase()] ?? k.toLowerCase()}\n${body.replace(/^> ?/gm, '').trimEnd()}\n:::\n`);
page = page.replace(/\]\((?!https?:|\/|#)([\w./-]+)(#[\w-]+)?\)/g, (m, f, h = '') => `](${REPO}/blob/main/${posix.join('src/lib', f)}${h})`);
page = page.replace(/(?<![\w/[])opencinecheck\.com(\/docs\/[\w/-]+(?:#[\w-]+)?)/g, '[opencinecheck.com$1]($1)');
writeFileSync('docs/developers/plugin-contract.md', head('The plugin contract', 'Every hook, page block and service a plugin can use.', `custom_edit_url: ${REPO}/blob/main/${CONTRACT}\n`) + page);

// What a webhook posts, from the same page, and what a role may do, from the code.
const hookDoc = /\n## Webhooks: what is posted\n([\s\S]*?)\n## /.exec(contract)[1].trim();
writeFileSync('docs/_gen/webhook-body.mdx', hookDoc.replace(/^\*\*Check the signature\*\* before/m, '## Check the signature\n\nDo this before').replace(/^\*\*The same event can arrive twice\*\* (\([^)]*\))\. /m, '## The same event can arrive twice\n\nFor example, $1. ').replace(/^\*\*Addresses\.\*\* /m, '## Addresses\n\n') + '\n');
const { CORE_PERMISSIONS } = await import(pathToFileURL(join(APP, 'src/lib/permissions.ts')).href);
const roleRows = CORE_PERMISSIONS.map((q) => [`${cell(q.label)} (\`${q.key}\`)`, [q.hint ?? '', q.admin ? 'Administrators’ by default.' : ''].filter(Boolean).join(' ')]);
writeFileSync('docs/reference/permissions.mdx', head('Permissions', 'Everything a role can allow.') + `Tick these when you [make a role](/docs/settings/roles). **Staff** has every one not marked for administrators; **Administrator** has them all.\n\n## The app's own\n\n| Permission | What it allows |\n| --- | --- |\n${roleRows.map(([k, v]) => `| ${k} | ${cell(v)} |`).join('\n')}\n\n## Each plugin's\n\nEvery installed plugin adds two:\n\n- **Use** opens its pages (\`<plugin>.use\`).\n- **Manage** opens its administrator pages and changes how it works (\`<plugin>.admin\`). Administrators' by default.\n\nSome add more:\n\n| Permission | Plugin | What it allows |\n| --- | --- | --- |\n${plugins.flatMap((p) => p.permissions.map((q) => `| ${cell(q.label)} (\`${q.key}\`) | [${words(p.name)}](/docs/plugins/${p.id}) | ${cell(q.hint ?? '')} |`)).join('\n')}\n`);

// How big each picture is, so a page never jumps while one loads.
const sizes = {};
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const ROOT = 'static/img/shots';
await Promise.all((existsSync(ROOT) ? walk(ROOT) : []).filter((f) => f.endsWith('.webp')).map(async (f) => { const m = await sharp(f).metadata(); sizes[relative(ROOT, f).replaceAll('\\', '/').replace(/\.webp$/, '')] = [Math.round(m.width / 2), Math.round(m.height / 2)]; }));
writeFileSync('data/shots.json', '{\n' + Object.keys(sizes).sort().map((k) => `"${k}": [${sizes[k]}]`).join(',\n') + '\n}\n');
console.log(`${plugins.length} plugins, ${Object.keys(sizes).length} pictures`);
