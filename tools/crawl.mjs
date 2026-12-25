// Finds every kind of page the sample programs show, by following links from the menu: writes data/pages.json.
import { SITES, session, close } from './lib.mjs';
import { writeFileSync, readFileSync } from 'node:fs';
const plugins = JSON.parse(readFileSync('data/plugins.json', 'utf8'));
const found = {};
await Promise.all(['rental', 'school'].map(async (site) => {
	const shape = (u) => u.pathname.replace(/\/\d+(?=\/|$)/g, '/N') + (u.search ? '?' + [...new Set([...u.searchParams.keys()])].sort().join('&') : '');
	const queue = ['/', '/admin', '/admin/bookings/new', '/admin/kiosk', '/admin/who', ...plugins.flatMap((p) => p.pages.map((x) => `/admin/p/${p.id}${x.key ? '/' + x.key : ''}`)), ...plugins.map((p) => `/admin/settings/plugins/${p.id}`)];
	const seen = new Set();
	const work = async () => {
		const page = await session(site);
		while (queue.length) {
			const path = queue.shift();
			const u = new URL(path, SITES[site].url);
			const k = shape(u);
			if (seen.has(k) || /signout|\.pdf|\.csv|\/files\/|\.zip|\.ics|\.db/.test(u.pathname)) continue;
			seen.add(k);
			const r = await page.goto(u.pathname + u.search).catch((e) => ({ status: () => 'ERR ' + e.message.slice(0, 60) }));
			const info = await page.evaluate(() => ({ title: document.title, h1: document.querySelector('h1')?.textContent.trim(), links: [...document.querySelectorAll('a[href]')].map((a) => a.href), text: document.querySelector('main')?.innerText.length })).catch(() => ({ links: [] }));
			(found[k] ??= {})[site] = { path, status: r?.status(), at: new URL(page.url()).pathname, h1: info.h1, title: info.title, text: info.text };
			for (const l of info.links) { const v = new URL(l); if (v.origin === u.origin && !seen.has(shape(v))) queue.push(v.pathname + v.search); }
		}
		await page.context().close();
	};
	await Promise.all([1, 2, 3, 4, 5, 6].map((n) => new Promise((r) => setTimeout(r, n * 250)).then(work)));
}));
writeFileSync('data/pages.json', JSON.stringify(Object.fromEntries(Object.entries(found).sort()), null, 1));
for (const [k, v] of Object.entries(found).sort()) { const x = v.rental ?? v.school; console.log(Object.entries(v).map(([s, y]) => s[0] + y.status).join(' '), k, '|', x.h1 ?? ''); }
await close();
