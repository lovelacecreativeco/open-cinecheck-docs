// Shared by the screenshot tools: the sample servers, signing in, taking a picture in light and dark, and looking it
// over for faults (contrast, clipped text, things that overlap or touch).
import { chromium } from 'playwright';
import sharp from 'sharp';
import { readFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createRequire } from 'node:module';

export const SITES = {
	rental: { url: process.env.RENTAL_URL ?? 'http://localhost:5411', email: 'owner@example.org' },
	school: { url: process.env.SCHOOL_URL ?? 'http://localhost:5412', email: 'teacher@example.org' },
	fresh: { url: process.env.FRESH_URL ?? 'http://localhost:5413', email: null }
};
/** The zone the sample programs run in (TZ of their servers): set it when it is night here, so that their day has pick-ups in it. */
const ZONE = process.env.ZONE || undefined;
export const PASSWORD = 'correct horse battery';
export const OUT = 'static/img/shots';
const axeSource = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');

export const SIZES = { desk: { width: 1280, height: 800 }, wide: { width: 1440, height: 900 }, phone: { width: 390, height: 844 } };
let browser;
export function open() { return (browser ??= chromium.launch()); }
export async function close() { await (await browser)?.close(); browser = undefined; }

const states = {};
/** A page signed in to one of the sample programs (or not, with `guest`). */
export async function session(site, { size = 'desk', guest = false, script = true, own = false } = {}) {
	const s = SITES[site];
	const b = await open();
	if (!guest && !own && s.email && !states[site]) {
		states[site] = (async () => {
			const c = await b.newContext({ baseURL: s.url, timezoneId: ZONE });
			const p = await c.newPage();
			await p.goto('/admin/signin');
			await p.getByLabel('Email').fill(s.email);
			await p.getByLabel('Password').fill(PASSWORD);
			await p.getByRole('button', { name: 'Sign in', exact: true }).click();
			await p.waitForURL((u) => !u.pathname.startsWith('/admin/signin'));
			const st = await c.storageState();
			await c.close();
			return st;
		})();
	}
	const ctx = await b.newContext({
		baseURL: s.url, timezoneId: ZONE, viewport: SIZES[size], deviceScaleFactor: 2, bypassCSP: true, javaScriptEnabled: script,
		hasTouch: size === 'phone', isMobile: size === 'phone', reducedMotion: 'reduce',
		storageState: guest || own || !s.email ? undefined : await states[site]
	});
	const page = await ctx.newPage();
	page.setDefaultTimeout(4500);
	if (own) { // its own sign-in, for pictures that lock the screen or sign out
		await page.goto('/admin/signin');
		await page.getByLabel('Email').fill(s.email);
		await page.getByLabel('Password').fill(PASSWORD);
		await page.getByRole('button', { name: 'Sign in', exact: true }).click();
		await page.waitForURL((u) => !u.pathname.startsWith('/admin/signin'));
	}
	return page;
}

export async function settle(page) {
	// Charts come when they near the screen, one after another: bring each into view and wait for it.
	for (const box of await page.locator('.later').all()) { await box.scrollIntoViewIfNeeded().catch(() => {}); await box.locator('.wait').waitFor({ state: 'detached', timeout: 8000 }).catch(() => {}); }
	for (const box of await page.locator('main .wait').all()) await box.scrollIntoViewIfNeeded({ timeout: 800 }).catch(() => {});
	await page.locator('main .wait').first().waitFor({ state: 'detached', timeout: 8000 }).catch(() => {});
	await page.evaluate(() => scrollTo(0, 0));
	await page.waitForLoadState('load').catch(() => {});
	await page.evaluate(() => Promise.race([Promise.all([document.fonts?.ready, ...[...document.images].filter((i) => !i.complete && i.loading !== 'lazy').map((i) => new Promise((r) => { i.onload = i.onerror = r; }))]), new Promise((r) => setTimeout(r, 2500))]).then(() => 1)).catch(() => {});
	await page.waitForTimeout(120);
}

/** What looks wrong on the page as it is now. */
export async function audit(page) {
	await page.evaluate(axeSource);
	return page.evaluate(async () => {
		const out = [];
		const r = await globalThis.axe.run(document, { resultTypes: ['violations'], runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] });
		for (const v of r.violations) for (const n of v.nodes.slice(0, 4)) out.push({ check: 'axe:' + v.id, where: n.target.join(' ').slice(0, 120), text: (n.failureSummary ?? '').split('\n')[1]?.trim().slice(0, 160) });
		const de = document.documentElement;
		if (de.scrollWidth > de.clientWidth + 1) out.push({ check: 'page-scrolls-sideways', where: 'page', text: `${de.scrollWidth} > ${de.clientWidth}` });
		const seen = (el) => { const b = el.getBoundingClientRect(), c = getComputedStyle(el); return b.width > 1 && b.height > 1 && c.visibility === 'visible' && c.opacity !== '0' && !el.closest('.sr-only,.visually-hidden,.skip') && el.checkVisibility(); };
		const name = (el) => (el.id ? '#' + el.id : el.tagName.toLowerCase() + '.' + String(el.className?.baseVal ?? el.className).split(' ').filter((x) => !x.startsWith('svelte-')).slice(0, 2).join('.')) + ' "' + (el.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 40) + '"';
		const main = document.querySelector('main') ?? document.body;
		const all = [...main.querySelectorAll('*')].filter(seen);
		for (const el of all) {
			const c = getComputedStyle(el);
			if (el.childNodes.length && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && /hidden|clip/.test(c.overflowX) && el.scrollWidth > el.clientWidth + 2) out.push({ check: 'text-cut', where: name(el), text: `${el.scrollWidth} in ${el.clientWidth}` });
		}
		// Controls that lie over each other, or touch.
		const ctl = all.filter((e) => e.matches('a[href],button,input:not([type=hidden]),select,textarea,summary')).slice(0, 220);
		const box = ctl.map((e) => e.getBoundingClientRect());
		for (let i = 0; i < ctl.length; i++) for (let j = i + 1; j < ctl.length; j++) {
			if (ctl[i].contains(ctl[j]) || ctl[j].contains(ctl[i])) continue;
			const w = Math.min(box[i].right, box[j].right) - Math.max(box[i].left, box[j].left), h = Math.min(box[i].bottom, box[j].bottom) - Math.max(box[i].top, box[j].top);
			if (w > 3 && h > 3) out.push({ check: 'overlap', where: name(ctl[i]), text: name(ctl[j]) + ` ${Math.round(w)}x${Math.round(h)}` });
			else if (ctl[i].matches('.btn,button,input,select') && ctl[j].matches('.btn,button,input,select') && ((w > 8 && h > -3 && h <= 0) || (h > 8 && w > -3 && w <= 0)) && !ctl[i].closest('.seg,[role=group],.joined')) out.push({ check: 'controls-touch', where: name(ctl[i]), text: name(ctl[j]) });
		}
		// Blocks with a border or a fill whose text sits on their edge, and boxes that touch each other.
		const framed = all.filter((e) => { const c = getComputedStyle(e); return e.matches('section,article,div,form,details,fieldset,p,ul') && (parseFloat(c.borderTopWidth) && parseFloat(c.borderLeftWidth)) && e.getBoundingClientRect().width > 120; });
		for (const f of framed) {
			const fb = f.getBoundingClientRect(), walk = document.createTreeWalker(f, NodeFilter.SHOW_TEXT);
			let n, hit = 0;
			while (!hit && (n = walk.nextNode())) {
				if (!n.textContent.trim() || !seen(n.parentElement)) continue;
				const rg = document.createRange(); rg.selectNodeContents(n); const t = rg.getBoundingClientRect();
				if (t.width && (t.left - fb.left < 5 || fb.right - t.right < 1 || t.top - fb.top < 2)) { hit = 1; out.push({ check: 'text-on-edge', where: name(f), text: n.textContent.trim().slice(0, 40) + ` left ${Math.round(t.left - fb.left)} top ${Math.round(t.top - fb.top)}` }); }
			}
			const next = f.nextElementSibling;
			if (next && framed.includes(next)) { const g = next.getBoundingClientRect().top - fb.bottom; if (g >= -0.5 && g < 6 && next.getBoundingClientRect().left < fb.right) out.push({ check: 'boxes-touch', where: name(f), text: name(next) + ` gap ${Math.round(g)}` }); }
		}
		return out;
	});
}

/** Take out what belongs to this computer: its folders and its test addresses. Every picture goes through this. */
export async function tidy(page) {
	await page.evaluate((city) => {
		const clean = (t) => (city ? t.replaceAll(city + ' time', 'Los Angeles time') : t).replace(/127\.0\.0\.1:62\d\d( plain)?/g, '192.168.1.5').replace(/\b(cc[ks]_)[0-9a-f]{12,}(_[0-9a-f]+)?/g, '$1EXAMPLE0000EXAMPLE0000EXAMPLE').replace(/https?:\/\/(localhost|127\.0\.0\.1):54\d\d/g, 'https://gear.example.org').replace(/(localhost|127\.0\.0\.1):54\d\d/g, 'gear.example.org').replace(/\/?[A-Z]:[\\/][^\s"'<>]*[\\/]([\w.-]+)/g, '/data/$1');
		const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
		let n;
		while ((n = walk.nextNode())) { const c = clean(n.data); if (c !== n.data) n.data = c; }
		for (const e of document.querySelectorAll('input,textarea')) if (e.type !== 'file' && e.type !== 'password') { const c = clean(e.value); if (c !== e.value) e.value = c; }
	}, ZONE?.split('/').pop().replaceAll('_', ' '));
	const left = await page.evaluate(() => /[A-Z]:[\\/](Users|home)|AppData|scratchpad/i.exec(document.body.innerText)?.[0]);
	if (left) throw new Error('This picture shows a folder of this computer: ' + left);
}

/** Save a picture as WebP. `clip`: a selector to crop to (with a little room), else the screen, or `full`. */
export async function picture(page, file, { clip, full, pad = 16, maxHeight = 1600 } = {}) {
	mkdirSync(dirname(file), { recursive: true });
	await tidy(page);
	let png;
	if (clip) {
		const loc = page.locator(clip).first();
		await loc.scrollIntoViewIfNeeded(); await page.waitForTimeout(150);
		await page.evaluate(() => scrollTo(0, 0)); // so the bar that stays at the top isn't drawn over it
		const b = await loc.evaluate((el) => { const r = el.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, width: r.width, height: r.height, w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight }; });
		const x = Math.max(0, b.x - pad), y = Math.max(0, b.y - pad);
		png = await page.screenshot({ fullPage: true, clip: { x, y, width: Math.min(b.w - x, b.width + pad * 2), height: Math.min(b.h - y, Math.min(maxHeight, b.height + pad * 2)) } });
	} else if (full) {
		const h = await page.evaluate(() => document.documentElement.scrollHeight);
		const v = page.viewportSize();
		png = await page.screenshot({ fullPage: true, clip: { x: 0, y: 0, width: v.width, height: Math.max(Math.min(h, maxHeight), Math.min(v.height, h)) } });
	} else png = await page.screenshot();
	await sharp(png).webp({ quality: 84, effort: 4 }).toFile(file);
}

/** Opens the newest read that is still open: an old one's checkout may be over. */
export async function latestRead(p) {
	for (let id = 20; id; id--) {
		const r = await p.goto('/admin/p/tags/read?id=' + id);
		if (r.ok() && !(await p.getByText('Nothing here can go out').count()) && (await p.getByRole('button', { name: 'Put this list away' }).count())) return id;
	}
	return 0;
}
export { join };
