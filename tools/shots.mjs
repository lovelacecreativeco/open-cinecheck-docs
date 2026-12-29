// Takes the still pictures in tools/list.mjs, in light and dark, and looks each one over.
//   node tools/shots.mjs [words in the names…]      --audit: look only, save nothing
import { session, settle, audit, picture, close, OUT, SIZES } from './lib.mjs';
import { LIST, settingsShots } from './list.mjs';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
const args = process.argv.slice(2), look = args.includes('--audit'), words = args.filter((a) => !a.startsWith('--'));
const plugins = JSON.parse(readFileSync('data/plugins.json', 'utf8'));
const jobs = [];
for (const [name, site, path, o = {}] of [...LIST, ...settingsShots(plugins)]) {
	if (words.length && !words.some((w) => name.includes(w))) continue;
	jobs.push({ name, site, path, o, size: 'desk' }, { name, site, path, o, size: 'phone', save: !!o.phone });
}
const found = [], failed = [];
const t0 = Date.now();
const worker = async () => {
	let j;
	while ((j = jobs.shift())) {
		const { name, site, path, o, size, save = true } = j;
		let page;
		try {
			page = await session(site, { size, guest: !!o.guest, own: !!o.own });
			const r = await page.goto(path);
			if (o.prep) await o.prep(page);
			await settle(page);
			if (r.status() >= 400) throw new Error('answered ' + r.status());
			for (const mode of ['light', 'dark']) {
				await page.emulateMedia({ colorScheme: mode, reducedMotion: 'reduce' });
				if (size === 'desk') {
					await page.setViewportSize(SIZES.desk);
					const h = await page.evaluate(() => document.documentElement.scrollHeight);
					await page.setViewportSize({ width: 1280, height: Math.max(560, Math.min(h, o.h ?? 900)) });
				}
				await page.waitForTimeout(60);
				for (const f of await audit(page)) found.push({ name, size, mode, ...f });
				if (!look && save) await picture(page, `${OUT}/${name}${size === 'phone' ? '.phone' : ''}${mode === 'dark' ? '.dark' : ''}.webp`, { clip: o.clip, maxHeight: o.max });
			}
		} catch (e) { failed.push(`${name} (${size}): ${String(e.message).split('\n')[0].slice(0, 160)}`); }
		await page?.context().close();
	}
};
await Promise.all(Array.from({ length: 8 }, worker));
await close();
mkdirSync('.audit', { recursive: true });
writeFileSync('.audit/found.json', JSON.stringify(found, null, 1));
const by = {};
for (const f of found) { const k = `${f.check} | ${f.where} | ${(f.text ?? '').replace(/\d+(\.\d+)?/g, 'N').slice(0, 110)}`; (by[k] ??= new Set()).add(`${f.name}:${f.size[0]}${f.mode[0]}`); }
const rows = Object.entries(by).sort((a, b) => b[1].size - a[1].size);
writeFileSync('.audit/found.txt', rows.map(([k, v]) => `${v.size}\t${k}\t${[...v].slice(0, 4).join(' ')}`).join('\n'));
console.log(`${Math.round((Date.now() - t0) / 1000)} s, ${rows.length} kinds of fault, ${failed.length} pictures failed`);
for (const f of failed) console.log('FAILED', f);
