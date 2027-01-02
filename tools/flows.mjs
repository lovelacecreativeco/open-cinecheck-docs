// Takes the pictures that need something done first: a booking filled in, a scan refused, a form signed.
//   node tools/flows.mjs [words in the names…]
// It changes the sample programs' records, so take the still pictures (tools/shots.mjs) first, on fresh samples.
// Stand-ins on this computer: 6203 (picture search), 6204 (the language model), 6206 (the letters tools/mail.mjs took).
// A name with a folder (core/…, paper/…) is saved there; the rest go to flow/.
import { session, settle, picture, close, open, OUT, SIZES, PASSWORD } from './lib.mjs';
import { createServer } from 'node:http';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname } from 'node:path';
import sharp from 'sharp';

const words = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const t0 = Date.now(), bad = [], took = [];
const FLOWS = [];
/** group: flows in one group run one after another, because they build on or disturb each other. */
const flow = (group, names, site, fn, opts = {}) => FLOWS.push({ group, names, site, fn, opts });

const at = (name) => `${OUT}/${name.includes('/') ? '' : 'flow/'}${name}`;
const shoot = async (p, name, { h = 900, phone = false, clip } = {}) => {
	await settle(p);
	for (const size of phone ? ['desk', 'phone'] : ['desk']) for (const mode of ['light', 'dark']) {
		await p.emulateMedia({ colorScheme: mode, reducedMotion: 'reduce' });
		await p.setViewportSize(SIZES[size]);
		if (size === 'desk') { const full = await p.evaluate(() => document.documentElement.scrollHeight); await p.setViewportSize({ width: 1280, height: Math.max(560, Math.min(full, h)) }); }
		await p.waitForTimeout(80);
		await picture(p, `${at(name)}${size === 'phone' ? '.phone' : ''}${mode === 'dark' ? '.dark' : ''}.webp`, { clip });
	}
	await p.setViewportSize(SIZES.desk); await p.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
	took.push(name);
};
const top = (p) => p.evaluate(() => scrollTo(0, 0));
const press = async (p, name, scope = p) => {
	const b = typeof name === 'string' || name instanceof RegExp ? scope.getByRole('button', { name }).first() : name;
	const post = p.waitForResponse((r) => ['POST', 'GET'].includes(r.request().method()) && r.request().resourceType() !== 'image', { timeout: 4000 }).catch(() => null);
	await b.click(); await post; await p.waitForTimeout(350); await settle(p);
};
const pick = async (sel, start) => sel.selectOption({ label: (await sel.locator('option').allTextContents()).map((x) => x.trim()).find((o) => o.startsWith(start)) });
const unfold = (p) => p.evaluate(() => document.querySelectorAll('main details').forEach((d) => (d.open = true)));
const today = async (p) => { await p.goto('/admin/bookings/new'); return (await p.locator('input[type=datetime-local]').first().inputValue()).slice(0, 10); };
const plus = (d, n, time = '') => new Date(Date.parse(d + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10) + (time && 'T' + time);
/** Like plus, but on to the next day the samples are open: never a Saturday, a Sunday or January 1. */
const openDay = (d, n, time = '') => { let to = plus(d, n); while ([0, 6].includes(new Date(to + 'T12:00:00Z').getUTCDay()) || to.endsWith('-01-01')) to = plus(to, 1); return to + (time && 'T' + time); };
const codesOf = async (p, q) => [...(await (await p.request.get('/admin/items?q=' + encodeURIComponent(q))).text()).matchAll(/class="code[^"]*"[^>]*>([0-9A-Z]{6})</g)].map((m) => m[1]);
const scan = async (p, code) => { const box = p.locator('input[name=code]').first(); await box.fill(code); const post = p.waitForResponse((r) => r.request().method() === 'POST', { timeout: 4000 }).catch(() => null); await box.press('Enter'); await post; await p.waitForTimeout(500); };
const book = async (p, who, from, to, gear, stop = false) => {
	await p.goto('/admin/bookings/new');
	await pick(p.locator('select[name=borrower]'), who);
	const t = p.locator('input[type=datetime-local]'); await t.nth(0).fill(from); await t.nth(1).fill(to); await p.waitForTimeout(700);
	for (const [g, n] of gear) await p.getByLabel(g, { exact: true }).first().fill(String(n));
	if (stop) return;
	await press(p, 'Book it');
};
/** Signed in as somebody else on the staff. */
const as = async (p, email) => {
	await p.goto('/admin/signin'); await p.getByLabel('Email').fill(email); await p.getByLabel('Password').fill(PASSWORD);
	await p.getByRole('button', { name: 'Sign in', exact: true }).click(); await p.waitForURL((u) => !u.pathname.startsWith('/admin/signin'));
};
/** The letters the pretend mail server took (tools/mail.mjs). */
const letters = async () => (await fetch(process.env.MAIL_READ ?? 'http://127.0.0.1:6206/')).json();
const unwrap = (l) => l.join('\n').replace(/=\r?\n/g, '').replace(/=3D/g, '=');
const codeOnPage = async (p, model) => { const html = await p.locator('main').innerHTML(); return (await codesOf(p, model)).find((c) => html.includes(c)); };
let paperPort = 6207; // up to 6210: papers are drawn one after another
/** A PDF's first page as a picture (light only: paper is white). */
const pdf = async (p, href, name, { width = 900, crop } = {}) => {
	const r = await p.request.get(href);
	if (!r.ok() || !/pdf/.test(r.headers()['content-type'])) throw new Error('not a PDF: ' + href + ' ' + r.status());
	const data = (await r.body()).toString('base64');
	const v = await (await open()).newPage({ viewport: { width, height: 1200 }, deviceScaleFactor: 2 });
	const srv = createServer((q, s) => { const f = { '/pdf.mjs': 'pdf.min.mjs', '/worker.mjs': 'pdf.worker.min.mjs' }[q.url]; s.setHeader('content-type', f ? 'text/javascript' : 'text/html'); s.end(f ? readFileSync('node_modules/pdfjs-dist/build/' + f) : '<body style="margin:0"></body>'); });
	const port = paperPort++;
	await new Promise((ok) => srv.listen(port, '127.0.0.1', ok));
	await v.goto(`http://127.0.0.1:${port}/`);
	await v.evaluate(async ([data, width]) => {
		const lib = await import('/pdf.mjs'); lib.GlobalWorkerOptions.workerSrc = '/worker.mjs';
		const doc = await lib.getDocument({ data: Uint8Array.from(atob(data), (c) => c.charCodeAt(0)) }).promise, pg = await doc.getPage(1);
		const vp = pg.getViewport({ scale: (width * 2) / pg.getViewport({ scale: 1 }).width }), c = document.createElement('canvas');
		c.width = vp.width; c.height = vp.height; c.style.width = width + 'px'; c.style.display = 'block'; document.body.append(c);
		await pg.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
	}, [data, width]);
	mkdirSync(dirname(at(name)), { recursive: true });
	const png = await v.locator('canvas').screenshot();
	const m = await sharp(png).metadata();
	await sharp(png).extract({ left: 0, top: 0, width: m.width, height: Math.round(m.height * (crop ?? 1)) }).webp({ quality: 86 }).toFile(`${at(name)}.webp`);
	await v.close(); srv.close(); took.push(name);
};

// ---- First run ----
flow('setup', ['setup-school'], 'fresh', async (p) => {
	await p.goto('/admin/setup'); await p.locator('input[name=template]').first().check(); await p.locator('input[name=set]').nth(1).check(); await p.waitForTimeout(400);
	await shoot(p, 'setup-school', { h: 1700 });
}, { guest: true });

flow('setup', ['setup-roles'], 'fresh', async (p) => {
	await p.goto('/admin/setup'); await p.locator('input[name=template]').first().check(); await p.waitForTimeout(400);
	await shoot(p, 'setup-roles', { clip: 'fieldset:has([name=roles])' });
}, { guest: true });

// ---- Signing in: a passkey made with a pretend fingerprint reader, and the backup codes that come with it ----
flow('signin', ['core/backup-codes'], 'rental', async (p) => {
	const c = await p.context().newCDPSession(p); await c.send('WebAuthn.enable');
	await c.send('WebAuthn.addVirtualAuthenticator', { options: { protocol: 'ctap2', transport: 'internal', hasResidentKey: true, hasUserVerification: true, isUserVerified: true, automaticPresenceSimulation: true } });
	await as(p, 'jo@example.org'); await p.goto('/admin/me'); const s = p.locator('section:has(form[action*="addPasskey"])').first();
	await p.waitForTimeout(500); await s.locator('summary').first().click(); await s.locator('[name=name]').first().fill('My phone');
	await s.getByRole('button', { name: 'Make a passkey' }).click(); await p.waitForTimeout(1500);
	await shoot(p, 'core/backup-codes', { clip: 'section:has(form[action*="ackups"]), section:has(form[action*="addPasskey"])' });
}, { guest: true });

// ---- The shared clock ----
flow('clock', ['shared-clock'], 'school', async (p) => {
	await as(p, 'lee@example.org'); await p.goto('/admin/p/time-tracking'); await p.waitForTimeout(300); await unfold(p);
	const f = p.locator('main form:has([name=pin]):has([name=again])').first(); await f.locator('[name=pin]').fill('4826'); await f.locator('[name=again]').fill('4826'); await press(p, 'Get my number', f);
	const said = await p.locator('main').innerText(), number = /number(?: is|:)?\s*(\d{1,4})\b/i.exec(said)?.[1]; if (!number) throw new Error('no number: ' + said.replace(/\s+/g, ' ').slice(100, 700));
	await p.goto('/admin/p/time-tracking/clock'); await press(p, /^Lock this screen/); await p.goto('/admin/p/time-tracking/clock');
	await p.locator('[name=number]').fill(number); await p.locator('[name=pin]').fill('4826'); const b = p.getByRole('button', { name: 'Clock in or out' }); await b.click(); await p.waitForTimeout(700);
	await shoot(p, 'shared-clock', { h: 700, phone: true });
}, { guest: true });

// ---- A sheet brought in ----
flow('sheets', ['import-words'], 'rental', async (p) => {
	await p.goto('/admin/sheets?sheet=items'); await p.locator('#csv').fill('Asset Tag,Item Name,Manufacturer,Serial Number,Status,Daily Rate\nC-01,Cinema camera B,Sony,88121,Available,250.00\nC-02,Cinema camera B,Sony,88122,Checked Out,250.00\nC-03,Cinema camera B,Sony,88123,In Repair,250.00');
	await press(p, 'Check it'); await shoot(p, 'import-words', { h: 1000 });
});
flow('sheets', ['import-paste', 'import-check', 'import-done'], 'rental', async (p) => {
	await p.goto('/admin/sheets');
	await p.locator('textarea[name=csv]').fill('2 camera bodies\n6 batteries 98 Wh\nGRIP\n12 C-stands\n40 sandbags\nLENSES\nZoom lens 24-70, serial 88121\nZoom lens 24-70, serial 88122');
	await shoot(p, 'import-paste', { h: 800 });
	await press(p, 'Check it'); await shoot(p, 'import-check', { h: 2000 });
	await press(p, /^(Apply|Add)/); await top(p); await shoot(p, 'import-done', { h: 900 });
});

// Made-up sites: nothing answers there, so the pictures stay on their way. Once only: after that the site is allowed.
flow('sheets', ['picture-links-check', 'settings/pictures'], 'rental', async (p) => {
	await p.goto('/admin/sheets?sheet=models');
	await p.locator('input[type=file]').first().setInputFiles({ name: 'models.csv', mimeType: 'text/csv', buffer: Buffer.from('Name,Image URL\nCamcorder,https://images.harbor-rentals.example/camcorder.jpg\nTripod,https://images.harbor-rentals.example/tripod.jpg\nHeadphones,https://photos.old-program.example/71.jpg\n') });
	await press(p, 'Check it'); await p.getByRole('checkbox', { name: /harbor-rentals/ }).check(); await press(p, 'Allow the ticked sites');
	await p.getByText('photos.old-program.example isn’t an allowed site yet').waitFor(); await shoot(p, 'picture-links-check', { h: 1000 });
	await press(p, /^Apply/); await p.goto('/admin/settings/pictures'); await shoot(p, 'settings/pictures', { h: 1000, phone: true });
});

// ---- Booking, scanning, bringing back ----
flow('counter', ['booking-filled', 'booking-refused', 'scan-out', 'hand-over', 'checkin-result', 'problem'], 'rental', async (p) => {
	const d = await today(p);
	await book(p, 'Maya Chen', plus(d, 0, '14:00'), openDay(d, 3, '12:00'), [['Mirrorless camera', 1], ['Tripod', 2], ['SD card 64 GB', 2]], true);
	await top(p); await shoot(p, 'booking-filled', { h: 1300 });
	await press(p, 'Book it'); const at = p.url(); if (!/bookings\/\d+/.test(at)) throw new Error('the booking was not made');
	// A camera that is on the shelf: the booking's page offers those codes to hand over by hand.
	const page = await p.locator('main').innerHTML(), out = (await codesOf(p, 'Mirrorless camera')).find((c) => page.includes(c));
	if (!out) throw new Error('no mirrorless camera is on the shelf'); await scan(p, out);
	await top(p); await shoot(p, 'scan-out', { h: 1300, phone: true });
	await p.locator('main summary').filter({ hasText: /Hand (one|some|them) over|No label to scan/ }).first().click(); await settle(p);
	await shoot(p, 'hand-over', { h: 1500 });
	await p.goto('/admin/scan'); await scan(p, out); await shoot(p, 'checkin-result', { h: 800, phone: true });
	const link = p.getByRole('link', { name: /Damaged|missing/i }).first();
	const href = await link.getAttribute('href'); await p.goto(href); await p.locator('main input[type=text], main textarea').first().fill('Lens cap is cracked').catch(() => {});
	await shoot(p, 'problem', { h: 900 });
	await p.goto('/admin/settings/rules'); await p.locator('form[action*=setDefault]').first().locator('[name=value]').fill('3'); await p.locator('form[action*=setDefault]').first().locator('[name=on]').check(); await press(p, 'Save', p.locator('form[action*=setDefault]').first());
	const f = p.locator('form:has([name=t_borrower])'); await pick(f.locator('[name=t_borrower]'), 'Leo Grant'); await pick(f.locator('[name=t_gear]'), 'Camcorder'); await f.locator('[name=t_pickup]').fill(plus(d, 1, '10:00')); await f.locator('[name=t_return]').fill(plus(d, 7, '10:00')); await press(p, 'Try it', f);
	await shoot(p, 'rules-try', { clip: 'section:has([name=t_borrower])' });
	await book(p, 'Leo Grant', openDay(d, 1, '10:00'), openDay(d, 7, '10:00'), [['Slider', 1]]);
	await shoot(p, 'booking-refused', { h: 1500 });
});

flow('counter', ['get-ready', 'what-would-work'], 'rental', async (p) => {
	await p.goto('/admin/bookings/5'); const c = await codeOnPage(p, 'Gimbal stabilizer'); if (!c) throw new Error('no gimbal to set aside');
	await scan(p, c); await top(p); await shoot(p, 'get-ready', { h: 1100, phone: true });
	const d = await today(p);
	await book(p, 'Maya Chen', openDay(d, 6, '10:00'), openDay(d, 7, '16:00'), [['Camcorder', 6]], true); await p.getByRole('button', { name: /^When is it free.*Camcorder/ }).first().click();
	await p.locator('#instead-h').waitFor(); await shoot(p, 'what-would-work', { clip: 'section:has(> #instead-h), div:has(> #instead-h)', phone: true });
});

// ---- Changing several at once; counted gear ----
flow('counter', ['bulk-items', 'bulk-models', 'counted-model'], 'rental', async (p) => {
	for (const [path, name, set] of [['/admin/items', 'bulk-items', async () => { await p.locator('#bulk [name=status]').selectOption({ label: 'Maintenance' }); await p.locator('#bulk [name=location]').fill('Repair bench'); }], ['/admin/models', 'bulk-models', async () => { await p.locator('#bulk [name=f_pricing__day_rate]').fill('35'); }]]) {
		await p.goto(path); const t = p.locator('main input[name=ids]'); for (const i of [1, 2, 4]) await t.nth(i).check();
		const more = p.getByRole('button', { name: 'Change them' }); if (await more.count()) await press(p, more.first()); /* Models opens its form by itself */ await set(); await top(p); await shoot(p, name, { h: 900 });
	}
	await p.goto('/admin/models'); const f = p.locator('form[action="?/create"]'); await f.locator('[name=name]').fill('Sandbag 25 lb'); await f.locator('[name=category]').fill('Grip'); await f.locator('[name=tracking]').selectOption({ index: 1 }); await f.locator('[name=count]').fill('40'); await press(p, 'Add model', f);
	if (!/models\/\d+/.test(p.url())) { await p.goto('/admin/models?q=Sandbag'); await p.getByRole('link', { name: /Sandbag/ }).first().click(); await p.waitForURL(/models\/\d+/); }
	await shoot(p, 'counted-model', { h: 1300 });
});

// ---- Settings ----
flow('settings', ['colors-teal', 'words', 'role-counter', 'guide-changes'], 'school', async (p) => {
	await p.goto('/admin/settings/colors'); await p.locator('[name=accent]').evaluate((e) => { e.value = '#0f766e'; for (const t of ['input', 'change']) e.dispatchEvent(new Event(t, { bubbles: true })); }); await p.waitForTimeout(300); await shoot(p, 'colors-teal', { h: 1500 });
	await p.goto('/admin/settings/general'); for (const [k, v] of Object.entries({ borrower: 'Member', borrowers: 'Members', staff: 'Librarians', room: 'Library of Things', booking: 'Loan', bookings: 'Loans', gear: 'Things' })) await p.locator(`form[action="?/terms"] [name=${k}]`).fill(v);
	await shoot(p, 'words', { clip: 'section:has(form[action="?/terms"])' });
	await p.goto('/admin/settings/roles'); await p.locator('main [name=name]').first().fill('Counter only'); for (const x of await p.locator('main [name=perm]:checked').all()) await x.uncheck(); for (const l of [/^\s*Make and change/, /^\s*Check gear out/, /^\s*Check gear in/, /^\s*See and edit/]) await p.locator('main label').filter({ hasText: l }).first().locator('input').check(); await shoot(p, 'role-counter', { clip: 'section:has(form[action="?/save"] [name=perm])' });
	await p.goto('/admin/settings/guide');
	for (const l of ['High school media program', 'No, it’s lent for free', 'The rules, once a year', 'Email them, and after a few late returns stop them booking', 'Some things only go to people trained on them', 'Class lists and terms', 'They book ahead', 'Write up what happened and follow the repair', 'A person can only hold so many bookings at once', 'A Slack channel']) await p.getByLabel(l).first().check();
	await press(p, 'See what would change'); await shoot(p, 'guide-changes', { h: 1500 });
});
flow('settings2', ['plugin-card', 'roster-check', 'roster-which'], 'school', async (p) => {
	await p.goto('/admin/settings/plugins/rosters'); await shoot(p, 'plugin-card', { h: 900 });
	await p.goto('/admin/borrowers/new'); await p.getByLabel('Name').fill('Hana Ito'); await press(p, /^Add/);
	await p.goto('/admin/p/rosters'); await p.locator('textarea[name=text]').fill('Class,Instructor,Term,Student name,Student email,Student ID\nAudio Basics,Rosa Diaz,Spring,Hana Ito,hana.ito@example.edu,100240\nAudio Basics,Rosa Diaz,Spring,Ivan Cruz,ivan.cruz@example.edu,100241\nAudio Basics,Rosa Diaz,Spring,Cy Lee,cy.lee@example.edu,100233\nAudio Basics,Rosa Diaz,Spring,Jo Park,,');
	await press(p, 'Check the roster'); await shoot(p, 'roster-check', { h: 1500 });
	await p.goto('/admin/p/rosters'); await p.locator('textarea[name=text]').first().fill('Name,Email,Sec\nHana Ito,hana.ito@example.edu,Audio Basics\nIvan Cruz,ivan.cruz@example.edu,Audio Basics'); await press(p, 'Check the roster'); await shoot(p, 'roster-which', { h: 900 });
});
flow('settings2', ['picture-search', 'picture-paste'], 'school', async (p) => {
	const pics = readdirPics(), sites = ['photo-store.example', 'maker.example', 'camera-reviews.example', 'rental-house.example'], at = (i) => `http://127.0.0.1:6203/p/${i}.jpg`;
	for (const x of pics) x.jpg = await sharp(x.f).flatten({ background: '#fff' }).resize(480).jpeg().toBuffer();
	const srv = createServer((q, s) => {
		const u = new URL(q.url, 'http://x'), m = /^\/p\/(\d+)\.jpg$/.exec(u.pathname);
		if (m) { s.setHeader('content-type', 'image/jpeg'); return s.end(pics[+m[1]].jpg); }
		s.setHeader('content-type', 'application/json'); s.end(JSON.stringify({ results: pics.map((x, i) => ({ title: x.t, url: `https://${sites[i % 4]}/${i}`, thumbnail: { src: at(i) }, properties: { url: at(i), width: 800, height: 600 } })) }));
	});
	await new Promise((ok) => srv.listen(6203, '127.0.0.1', ok));
	try {
		await p.goto('/admin/settings/plugins'); if (await p.getByRole('button', { name: 'Install Picture search', exact: true }).count()) { await press(p, 'Install Picture search'); await p.waitForURL(/picture-search/); } await p.goto('/admin/settings/plugins/picture-search'); await p.getByLabel('API key for Brave', { exact: true }).fill('made-up-for-the-picture'); await press(p, /^Save/);
		await p.goto('/admin/models'); await p.getByRole('link', { name: 'Mirrorless camera', exact: true }).first().click(); await p.waitForURL(/models\/\d+/); await unfold(p); await p.getByLabel('Look for').fill('camera'); await press(p, 'Search Brave'); await p.getByRole('list', { name: 'Pictures found for camera' }).waitFor();
		await shoot(p, 'picture-search', { clip: 'section:has(#web-h)' });
		await p.evaluate(async () => { const d = new DataTransfer(), b = await (await fetch(document.querySelector('.results img').src)).blob(); d.items.add(new File([b], 'image.jpg', { type: 'image/jpeg' })); d.setData('text/html', '<img src="https://maker.example/mirrorless-camera.jpg">'); document.body.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })); });
		await p.getByAltText('The one you are adding').waitFor(); await shoot(p, 'picture-paste', { clip: 'section:has(#picture-add-h)' });
	} finally { srv.close(); }
});

// ---- Certifications, agreements, the lab ----
flow('agree', ['scan-refused'], 'school', async (p) => {
	const d = await today(p), next = [5, 6].includes(new Date(d + 'T12:00:00Z').getUTCDay()) ? 3 : 1; // the room is closed at the weekend
	await book(p, 'Cy Lee', plus(d, 0, '16:00'), plus(d, next, '15:00'), [['Mirrorless camera', 1]]);
	for (const c of await codesOf(p, 'Mirrorless camera')) { await scan(p, c); if (await p.getByText(/Camera basics/).count()) break; }
	await top(p); await shoot(p, 'scan-refused', { h: 1400 });
});
flow('agree', ['agreement-phone', 'paper/agreement-to-sign'], 'school', async (p) => {
	await p.goto('/admin/p/checkout-agreement/sign?booking=6'); await press(p, 'Sign on their own phone'); await p.locator('main').getByText('This address only opens on this computer').evaluateAll((l) => l.forEach((e) => e.remove())); /* true of these samples only */ await shoot(p, 'agreement-phone', { clip: 'section:has(h2:text("Sign on their own phone"))' });
	await p.goto('/admin/p/checkout-agreement/paper?booking=6'); await pdf(p, await p.locator('main a[href*=".pdf"]').first().getAttribute('href'), 'paper/agreement-to-sign');
});
flow('agree', ['agreement-sign', 'agreement-pdf'], 'school', async (p) => {
	const d = await today(p);
	await book(p, 'Ada Park', plus(d, 0, '16:00'), plus(d, [2, 3].includes(new Date(d + 'T12:00:00Z').getUTCDay()) ? 6 : [1, 7].includes(new Date(d + 'T12:00:00Z').getUTCDay()) ? 4 : 5, '15:00'), [['Tripod', 1], ['Headphones', 1]]);
	const id = /bookings\/(\d+)/.exec(p.url())?.[1]; if (!id) throw new Error('not booked');
	await scan(p, (await codesOf(p, 'Tripod'))[4]);
	await p.goto('/admin/p/checkout-agreement/sign?booking=' + id); await press(p, /^Lock this screen/);
	for (const b of await p.locator('input[name^=agree_]').all()) await b.check();
	await p.getByLabel('Type your full name').fill('Ada Park');
	const pad = p.locator('canvas').first(); await pad.scrollIntoViewIfNeeded(); const r = await pad.boundingBox();
	await p.mouse.move(r.x + 40, r.y + r.height * 0.6); await p.mouse.down();
	for (let i = 1; i <= 60; i++) await p.mouse.move(r.x + 40 + i * 4, r.y + r.height * (0.55 + 0.26 * Math.sin(i / 3.1) * Math.cos(i / 9)));
	await p.mouse.up(); await top(p); await shoot(p, 'agreement-sign', { h: 1800, phone: true });
	await press(p, 'Sign for this gear');
	const q = await session('school'); await q.goto('/admin/p/checkout-agreement/record?booking=' + id); await settle(q);
	const href = await q.locator('a[href*=".pdf"]').first().getAttribute('href'); await pdf(q, href, 'agreement-pdf'); await q.context().close();
}, { own: true });
flow('lab', ['lab-in'], 'school', async (p) => {
	await p.goto('/admin/p/lab-checkin/kiosk?lab=1'); await press(p, 'Lock this screen as a kiosk'); await p.goto('/admin/p/lab-checkin/kiosk?lab=1');
	await p.getByLabel('Type your name').fill('Dana'); await press(p, 'Find my name');
	const s = p.getByLabel('Your name', { exact: true }); if (await s.count()) await pick(s, 'Dana');
	await shoot(p, 'lab-in', { h: 1200, phone: true });
}, { own: true });

// ---- Papers and keys ----
flow('money', ['invoice-draft', 'invoice-pdf', 'api-key'], 'rental', async (p) => {
	await p.goto('/admin/settings/documents'); const t = p.locator('main textarea').first(); await t.fill('12 Pier Road, Bayview, CA 90000\n555 010 0142 • desk@harbor.example.org\nTax ID 12-3456789'); await press(p, /^Save/);
	await p.goto('/admin/p/pricing/invoice?id=1'); await pdf(p, await p.locator('a[href*=".pdf"]').first().getAttribute('href'), 'invoice-pdf');
	await p.goto('/admin/p/pricing/invoice?booking=3'); if (await p.getByRole('button', { name: 'Make an invoice' }).count()) await press(p, 'Make an invoice'); await top(p); await shoot(p, 'invoice-draft', { h: 1900 });
	await p.goto('/admin/p/api'); await unfold(p); const f = p.locator('#make'); await f.locator('[name=name]').fill('Front desk assistant'); for (const s of ['catalog_read', 'bookings_read', 'borrowers_read']) await f.locator(`[name=scope_${s}]`).check(); await press(p, 'Make the key');
	// Never a real key, not even a sample program's.
	await p.evaluate(() => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const c = (t) => t.replace(/\b(cck?_)[A-Za-z0-9_-]{16,}/g, '$1EXAMPLE0000EXAMPLE0000EXAMPLE'); let n; while ((n = w.nextNode())) n.data = c(n.data); document.querySelectorAll('input').forEach((e) => (e.value = c(e.value))); });
	await top(p); await shoot(p, 'api-key', { h: 1100 });
});
flow('labels', ['labels-pdf'], 'school', async (p) => {
	await p.goto('/admin/labels'); const href = await p.locator('a[href*="labels.pdf"]').first().getAttribute('href').catch(() => null);
	await pdf(p, href ?? '/admin/labels.pdf?what=all&stock=letter30', 'labels-pdf', { crop: 0.5 });
});

flow('money', ['paper/pull-list', 'paper/checkout-list', 'paper/still-out', 'paper/purchase-order', 'paper/quote'], 'rental', async (p) => {
	await pdf(p, '/admin/bookings/3/list.pdf?kind=pull', 'paper/pull-list', { crop: 0.62 });
	await pdf(p, '/admin/bookings/1/list.pdf?kind=out', 'paper/checkout-list');
	await pdf(p, '/admin/bookings/1/list.pdf?kind=due', 'paper/still-out', { crop: 0.62 });
	await pdf(p, '/admin/p/supply/files/po.pdf?id=1', 'paper/purchase-order', { crop: 0.62 });
	await pdf(p, '/admin/p/pricing/files/quote.pdf?id=1', 'paper/quote', { crop: 0.8 });
});
flow('counter', ['paper/day', 'paper/going-out'], 'rental', async (p) => {
	await pdf(p, '/admin/paper/day.pdf?only=list', 'paper/day', { crop: 0.72 });
	await pdf(p, '/admin/paper/day.pdf?only=out', 'paper/going-out', { crop: 0.62 });
});
flow('labels', ['paper/repair-ticket'], 'school', async (p) => {
	const a = p.locator('main a[href*=".pdf"]').first(); await p.goto('/admin/p/incidents/incident?id=1');
	if (!(await a.count())) { await unfold(p); const f = p.locator('main form:has([name=repairer])').first(); await f.locator('[name=repairer_name]').fill('Bayside Repairs'); await f.locator('[name=estimate]').fill('60.00'); await f.locator('[name=parts]').fill('Leg lock').catch(() => {}); await press(p, /^Open the repair ticket/, f); await p.goto('/admin/p/incidents/incident?id=1'); }
	await pdf(p, await a.getAttribute('href'), 'paper/repair-ticket', { crop: 0.7 });
});

// ---- The shop, the portal, the kiosk ----
flow('shop', ['shop-dates', 'shop-filters', 'shop-drawer', 'shop-checkout', 'shop-done'], 'rental', async (p) => {
	const d = openDay(new Date().toISOString().slice(0, 10), 7), back = openDay(d, 3);
	await p.goto('/gear'); await p.getByLabel(/^Pick-?up date/i).fill(d); await p.getByLabel(/^Return date/).fill(back); await press(p, 'Show what’s free'); await shoot(p, 'shop-dates', { h: 1500 });
	const list = `/gear?from=${d}&to=${back}`, adds = p.getByRole('button', { name: /^Add to cart/ });
	await p.goto(`${list}&kind=Lighting`); await shoot(p, 'shop-filters', { h: 900, phone: true });
	await p.goto(list); await press(p, adds.first()); await p.goto(list); await press(p, adds.nth(1)); await p.getByRole('dialog', { name: 'Cart' }).getByText('Total').first().waitFor(); await shoot(p, 'shop-drawer', { h: 860, phone: true });
	await p.goto('/cart/checkout'); await p.getByLabel('Your name').fill('Noor Haddad'); await p.getByLabel('Email address').fill('noor@example.com'); await p.getByLabel(/^Phone/).fill('555 010 0177').catch(() => {});
	const w = p.getByLabel(/damage waiver/i).first(); if (await w.count()) await w.check(); await shoot(p, 'shop-checkout', { h: 1800 });
	const before = (await letters()).length; await press(p, /^(Book now|Email me the link)/);
	let link; for (let i = 0; i < 20 && !link && (await p.getByRole('heading', { name: /email/i }).count()); i++) { await p.waitForTimeout(250); link = /https?:\/\/[^\s"<>]*\/(?:pub\/storefront|cart|order)[^\s"<>]*/.exec(unwrap((await letters()).slice(before)))?.[0]; }
	if (link) { await p.goto(link); await press(p, /^Confirm/); } await top(p); await shoot(p, 'shop-done', { h: 1300 });
}, { guest: true });
flow('assistant', ['assistant-ask', 'assistant-draft'], 'rental', async (p) => {
	// A stand-in for the language model (tools/seed.mjs set its address): it answers as a small one would.
	const srv = createServer((q, s) => { let b = ''; q.on('data', (x) => (b += x)); q.on('end', () => { const sys = JSON.parse(b || '{}').messages?.[0]?.content ?? ''; const id = (n) => new RegExp('(m\\d+): ' + n).exec(sys)?.[1];
		s.setHeader('content-type', 'application/json'); s.end(JSON.stringify({ choices: [{ message: { content: JSON.stringify({ borrower_name: 'Maya', borrower_email: null, pickup_day: null, pickup_time: null, return_day: null, return_time: null, items: [{ id: id('Camcorder'), qty: 2 }, { id: id('Tripod'), qty: 2 }], not_in_catalog: ['a drone'], note: null, questions: [] }) } }] })); }); });
	await new Promise((ok) => srv.listen(6204, '127.0.0.1', ok));
	try {
		const name = (n) => new Date(Date.now() + n * 864e5).toLocaleDateString('en-US', { weekday: 'long' });
		await p.goto('/admin/p/assistant'); await p.getByLabel('What do they need?').fill(`Maya needs two camcorders, two tripods and a drone ${name(4)} to ${name(6)}`); await shoot(p, 'assistant-ask', { h: 900 });
		await press(p, /^Draft a/); await p.waitForURL(/draft\?id=/); await top(p); await shoot(p, 'assistant-draft', { h: 1400 });
	} finally { srv.close(); }
});
flow('portal', ['portal-signin', 'portal', 'portal-moretime', 'portal-waiting', 'portal-moretime-staff'], 'rental', async (p) => {
	// Ada Park's address is on her record already (tools/seed.mjs); her letter goes to the pretend server (tools/mail.mjs).
	const before = (await letters()).length;
	await p.goto('/account/signin'); await shoot(p, 'portal-signin', { h: 800 });
	await p.getByLabel(/^Email/).first().fill('ada@harborlight.example'); await press(p, /sign-in link/);
	let got = []; for (let i = 0; i < 20 && !got.length; i++) { await p.waitForTimeout(250); got = (await letters()).slice(before); }
	const mail = unwrap(got); const link = /https?:\/\/[^\s"<>]*\/pub\/portal\/[^\s"<>]*/.exec(mail)?.[0]; if (!link) throw new Error('no sign-in link was emailed');
	await p.goto(link); const go = p.getByRole('button', { name: /sign in|Sign me in/i }).first(); if (await go.count()) await press(p, go);
	if (!/\/account/.test(p.url())) await p.goto('/account'); await shoot(p, 'portal', { h: 1700, phone: true });
	const more = p.locator('summary').filter({ hasText: /more time|longer/i }).first(); await more.click(); await p.waitForTimeout(200);
	const f = p.locator('form').filter({ has: p.getByRole('button', { name: /^Ask/ }) }).first(), box = f.locator('input[type=datetime-local], input[type=date]').first();
	const was = await box.inputValue(), d = plus((was || new Date().toISOString()).slice(0, 10), was ? 1 : 3); await box.fill((await box.getAttribute('type')) === 'date' ? d : d + 'T12:00'); await f.locator('textarea, input[type=text]').first().fill('The shoot runs a day over');
	await shoot(p, 'portal-moretime', { h: 1100 }); await press(p, f.getByRole('button', { name: /^Ask/ }).first());
	await p.goto('/account'); const wait = p.getByRole('link', { name: /Waiting for gear/ }).first(); await wait.click(); await settle(p);
	const g = p.locator('main form:has(select)').first(); await pick(g.locator('select').first(), 'Camcorder'); const t = g.locator('input[type=datetime-local], input[type=date]'), day = (n) => plus(new Date().toISOString().slice(0, 10), n);
	for (const [k, n] of [[0, 2], [1, 3]]) await t.nth(k).fill((await t.nth(k).getAttribute('type')) === 'date' ? day(n) : day(n) + 'T10:00'); const many = g.locator('input[type=number], input[inputmode=numeric]').first(); if (await many.count()) await many.fill('6');
	await press(p, g.locator('button').last()); await top(p); await shoot(p, 'portal-waiting', { h: 1300 });
	const s = await session('rental'); await s.goto('/admin/p/portal/more-time'); await shoot(s, 'portal-moretime-staff', { h: 1000 }); await s.context().close();
}, { guest: true });
flow('kiosk', ['kiosk-gear', 'kiosk-invoice', 'kiosk-details', 'kiosk-done'], 'rental', async (p) => {
	await p.goto('/admin/p/kiosks'); await p.locator('main a[href*="/admin/p/kiosks/open?k="]').first().click(); await settle(p); await press(p, 'Lock this screen as a kiosk');
	await press(p, /^Rent gear/); const d = openDay(new Date().toISOString().slice(0, 10), 8);
	await p.getByLabel(/^Pick-?up date/i).fill(d); await p.getByLabel(/^Return date/).fill(openDay(d, 2)); await press(p, /^Next: choose/);
	const add = p.getByRole('button', { name: /^Add .* to my list/ }); await press(p, add.first()); if ((await add.count()) > 1) await press(p, add.nth(1)); await top(p); await shoot(p, 'kiosk-gear', { h: 1300 });
	await p.getByRole('link', { name: /^Next: see your invoice/ }).first().click(); await settle(p); await shoot(p, 'kiosk-invoice', { h: 1300 });
	await p.getByRole('link', { name: /^Next: your details/ }).first().click(); await settle(p);
	await p.getByLabel(/name/i).first().fill('Mina Solberg'); await p.getByLabel(/^Email/).fill('mina@example.com'); const w = p.locator('#ins-waiver'); if (await w.count()) await w.check(); const t = p.locator('#terms'); if (await t.count()) await t.check();
	await top(p); await shoot(p, 'kiosk-details', { h: 1500 }); await p.locator('main button[type=submit], main form button').last().click(); await settle(p); await top(p); await shoot(p, 'kiosk-done', { h: 1300 });
}, { own: true });

function readdirPics() {
	const dir = process.env.SAMPLE_PICTURES ?? '../open-cinecheck/src/lib/samples/gear';
	return ['mirrorless-camera', 'camcorder', 'action-camera', 'cinema-camera-body'].map((t) => ({ t: t.replaceAll('-', ' '), f: `${dir}/${t}.jpg` }));
}

const groups = {};
for (const f of FLOWS) if (!words.length || f.names.some((n) => words.some((w) => n.includes(w)))) (groups[f.group] ??= []).push(f);
const stop = setTimeout(() => { console.log('Stopped after 110 seconds. Taken:', took.join(' ')); for (const b of bad) console.log('FAILED', b); process.exit(1); }, 110_000);
await Promise.all(Object.values(groups).map(async (list) => {
	for (const f of list) {
		let p; const before = took.length;
		try { p = await session(f.site, f.opts); await f.fn(p); }
		catch (e) {
			const missing = f.names.filter((n) => !took.includes(n));
			bad.push(`${missing.join(', ')} at ${p?.url()}: ${String(e.message).split('\n').slice(0, 3).join(' ').slice(0, 700)}`);
			mkdirSync('.audit/fail', { recursive: true }); await p?.screenshot({ path: `.audit/fail/${missing[0]}.png`, fullPage: true }).catch(() => {});
		}
		await p?.context().close();
	}
}));
clearTimeout(stop); await close();
console.log(`${Math.round((Date.now() - t0) / 1000)} s, ${took.length} taken`);
for (const b of bad) console.log('FAILED', b);
