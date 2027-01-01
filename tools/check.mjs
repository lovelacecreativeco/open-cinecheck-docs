// Opens every page of the built site on a desk and a phone, in light and dark, and looks for what a reader would trip
// over: text too faint, pages wider than the phone, pictures that don't load, pictures nobody uses, and anything that
// belongs to the computer the pictures were taken on. Broken links stop the build itself (docusaurus.config.ts).
//   npm run build && npm run check        [words in the addresses…]
import { createServer } from 'node:http';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { createRequire } from 'node:module';
import { chromium } from 'playwright';

const words = process.argv.slice(2), t0 = Date.now(), problems = new Map(), notes = [];
const say = (what, where) => problems.set(what, [...(problems.get(what) ?? []), where]);
const files = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(d, e.name)) : [join(d, e.name)]));
if (!existsSync('build/index.html')) { console.log('Build the site first: npm run build'); process.exit(1); }

// The words and pictures on disk.
const text = files('docs').filter((f) => /\.mdx?$/.test(f)).map((f) => [f, readFileSync(f, 'utf8')]);
for (const [f, t] of text) for (const m of t.matchAll(/[A-Z]:\\Users\\|\/home\/(?!cinecheck)[a-z]+\/|localhost:541\d/g)) say(`"${m[0]}" in the text`, f);
const used = new Set(text.flatMap(([, t]) => [...t.matchAll(/<Shot\b[^>]*\bname="([^"]+)"/g)].map((m) => m[1])));
const spare = Object.keys(JSON.parse(readFileSync('data/shots.json', 'utf8'))).filter((n) => !/\.(dark|phone)/.test(n) && !used.has(n));
if (spare.length) notes.push(`${spare.length} pictures on no page: ${spare.join(', ')}`);

// The built pages, in a browser.
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.json': 'application/json' };
const server = createServer((q, s) => {
	// Served under /docs, as online: an address outside it isn't this site's.
	const all = decodeURIComponent(new URL(q.url, 'http://x').pathname), path = /^\/docs(\/|$)/.test(all) ? all.slice(5) || '/' : null;
	const f = path === null ? undefined : [join('build', path), join('build', path + '.html'), join('build', path, 'index.html')].find((x) => existsSync(x) && statSync(x).isFile());
	s.writeHead(f ? 200 : 404, { 'content-type': TYPES[extname(f ?? '')] ?? 'text/html' });
	s.end(readFileSync(f ?? 'build/404.html'));
});
await new Promise((ok) => server.listen(+(process.env.PORT ?? 6210), '127.0.0.1', ok));
const base = `http://127.0.0.1:${server.address().port}`;
const pages = [...readFileSync('build/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname).filter((p) => !words.length || words.some((w) => p.includes(w)));
const axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const browser = await chromium.launch();
const jobs = pages.flatMap((p) => [[p, 1280, 'light'], [p, 390, 'dark']]);
const count = jobs.length;
const work = async () => {
	for (let j; (j = jobs.shift()); ) {
		const [path, width, scheme] = j, at = `${path} (${width === 390 ? 'phone, dark' : 'desk, light'})`;
		const page = await browser.newPage({ viewport: { width, height: 850 }, colorScheme: scheme, reducedMotion: 'reduce' });
		page.on('pageerror', (e) => say('error: ' + String(e.message).slice(0, 120), at));
		page.on('response', (r) => { if (r.status() >= 400) say('missing: ' + new URL(r.url()).pathname, at); });
		try {
			await page.goto(base + path, { waitUntil: 'load' });
			// Code gets its dark colors when the page's script has run, so look only then.
			await page.waitForSelector('html[data-has-hydrated=true]', { state: 'attached', timeout: 10000 }); await page.waitForTimeout(100);
			const wide = await page.evaluate(() => { const w = document.documentElement.clientWidth; return document.documentElement.scrollWidth > w + 1 ? [...document.querySelectorAll('main *')].filter((e) => e.getBoundingClientRect().right > w + 1).slice(-1).map((e) => e.tagName + '.' + e.className)[0] ?? 'something' : null; });
			if (wide) say('wider than the screen', `${at}: ${wide}`);
			await page.evaluate(axe);
			for (const v of await page.evaluate(() => axe.run({ runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] }).then((r) => r.violations.map((x) => [x.id, x.nodes.length, x.nodes[0].target.join(' ')])))) say(`axe: ${v[0]}`, `${at} ×${v[1]} ${v[2].slice(0, 100)}`);
		} catch (e) { say('could not be looked at', `${at}: ${String(e.message).split('\n')[0].slice(0, 100)}`); }
		await page.close();
	}
};
await Promise.all(Array.from({ length: 6 }, work));
await browser.close(); server.close();
for (const [what, where] of problems) console.log(`${where.length}\t${what}\n\t${where.slice(0, 3).join('\n\t')}`);
for (const n of notes) console.log('note\t' + n);
console.log(`${pages.length} pages, ${count} looks, ${Math.round((Date.now() - t0) / 1000)} s: ${problems.size ? problems.size + ' kinds of problem' : 'nothing wrong'}`);
process.exit(problems.size ? 1 : 0);
