// Adds what the app's own seeding scripts leave out, so every page has something to show. Run after them (see README).
// Each step runs once: it looks for its own result first. A step that fails says so and the rest go on.
import { readFileSync } from 'node:fs';
import { session, close, settle, latestRead } from './lib.mjs';
import { HOME } from './list.mjs';
let bad = 0;
const step = async (label, fn) => { try { await fn(); console.log('ok   ', label); } catch (e) { bad++; console.log('FAILED', label, '|', String(e.message).split('\n').slice(0, 3).join(' ').slice(0, 260)); } };
const has = async (p, t) => (await p.getByText(t).count()) > 0;
const pick = async (sel, start) => sel.selectOption({ label: (await sel.locator('option').allTextContents()).map((x) => x.trim()).find((o) => o.startsWith(start)) });
const press = async (scope, name) => { const pg = scope.page ? scope.page() : scope; const b = typeof name === 'string' || name instanceof RegExp ? scope.getByRole('button', { name }).first() : name; const post = pg.waitForResponse((r) => r.request().method() === 'POST', { timeout: 4000 }).catch(() => null); await b.click(); await post; await pg.waitForTimeout(350); await settle(pg); };
const words = async (p) => (await p.locator('main').innerText()).replace(/\s+/g, ' ').slice(0, 400);
const open = (p) => p.evaluate(() => document.querySelectorAll('main details').forEach((d) => (d.open = true)));
const need = async (p, t) => { if (!(await has(p, t))) throw new Error('no "' + t + '" on ' + p.url() + ': ' + await words(p)); };
const install = async (p, ids) => { for (const id of ids) { await p.goto('/admin/settings/plugins/' + id); const b = p.getByRole('button', { name: /^Install/ }).first(); if (await b.count()) await press(p, /^Install/); } };
const dayer = async (p) => { await p.goto('/admin/bookings/new'); const t = (await p.locator('input[type=datetime-local]').first().inputValue()).slice(0, 10); return (n, time) => new Date(Date.parse(t + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10) + (time ? 'T' + time : ''); };
/** Like dayer, but counting only Monday to Friday (and never January 1): the days a school is open. */
const opener = async (p) => { const day = await dayer(p); return (n, time) => { let i = 0, left = n; for (;; i++) { const d = day(i), w = new Date(d + 'T12:00:00Z').getUTCDay(); if (w && w < 6 && !d.endsWith('-01-01') && left-- === 0) return day(i, time); } }; };

/** Someone's email, on their own page. */
const mail = async (p, name, email) => {
	await p.goto('/admin/borrowers?q=' + encodeURIComponent(name)); const a = p.locator('main a[href^="/admin/borrowers/"]').filter({ hasText: name }).first(); if (!(await a.count())) return;
	await a.click(); await p.waitForURL(/borrowers\/\d+/); if (await has(p, email)) return;
	const e = p.locator('main a.part-edit').first(); if (await e.count()) { await e.click(); await p.waitForTimeout(400); }
	await p.evaluate(() => document.querySelectorAll('main details').forEach((d) => (d.open = true)));
	const f = p.locator('main form:has([name=email])').first(); await f.locator('[name=email]').fill(email); await press(f, /^Save/);
};
const fieldsAndPlaces = async (p, site, fields, places) => {
	await step(`${site}: fields of its own`, async () => { for (const [label, type, choices] of fields) { await p.goto('/admin/settings/fields'); if (await p.locator('main').getByText(label, { exact: true }).count()) continue; await p.locator('main [name=label]').fill(label); await p.locator('main [name=type]').selectOption(type); if (choices) await p.locator('main [name=choices]').fill(choices); await press(p, 'Add this field'); } });
	await step(`${site}: places`, async () => { for (const n of places) { await p.goto('/admin/settings/locations'); if (await p.getByText(n, { exact: true }).count()) continue; await p.locator('main [name=name]').fill(n); await press(p, 'Add this location'); } });
};

const school = async () => {
	const p = await session('school');
	// Every plugin whose pictures aren't taken at the rental house, and the calendar, which both show.
	const every = JSON.parse(readFileSync('data/plugins.json', 'utf8')).map((x) => x.id);
	await step('school: its plugins', () => install(p, [...every.filter((id) => !HOME.rental.includes(id)), 'calendar']));
	const day = await dayer(p), open_ = await opener(p);
	await fieldsAndPlaces(p, 'school', [['Warranty ends', 'date', ''], ['Lab', 'text', '']], ['Cage A', 'Cage B', 'Repair bench', 'Studio 1']);
	await step('school: emails of the people already here', async () => {
		for (const [name, email] of [['Ada Park', 'ada.park@example.edu'], ['Ben Ortiz', 'ben.ortiz@example.edu']]) await mail(p, name, email);
	});
	await step('school: a class roster', async () => {
		await p.goto('/admin/p/rosters');
		if (await has(p, 'Video Production 1')) return;
		await p.locator('textarea[name=text]').fill(`Class,Instructor,Term,Student name,Student email,Student ID
Video Production 1,Rosa Diaz,Spring,Ada Park,ada.park@example.edu,100231
Video Production 1,Rosa Diaz,Spring,Ben Ortiz,ben.ortiz@example.edu,100232
Video Production 1,Rosa Diaz,Spring,Cy Lee,cy.lee@example.edu,100233
Video Production 1,Rosa Diaz,Spring,Dana Kim,dana.kim@example.edu,100234
Documentary,Omar Haddad,Spring,Eli Stone,eli.stone@example.edu,100235
Documentary,Omar Haddad,Spring,Farah Aziz,farah.aziz@example.edu,100236
Documentary,Omar Haddad,Spring,Ada Park,ada.park@example.edu,100231
Documentary,Omar Haddad,Spring,Gus Reyes,,`);
		await press(p, 'Check the roster'); await press(p, /^Import/); await p.goto('/admin/p/rosters'); await need(p, 'Documentary');
	});
	await step('school: a term', async () => {
		await p.goto('/admin/p/semesters');
		if (await has(p, 'Spring term')) return;
		const f = p.locator('#add');
		await f.locator('[name=name]').fill('Spring term'); await f.locator('[name=first_day]').fill(day(-20)); await f.locator('[name=last_day]').fill(day(95));
		await f.locator('[name=last_out]').fill(day(88)); await f.locator('[name=return_by]').fill(day(92)); await f.locator('[name=longest]').fill('7');
		await press(f, 'Add the term'); await need(p, 'Spring term');
	});
	await step('school: the production form', async () => {
		await p.goto('/admin/p/productions/form');
		const f = p.locator('#preset'); if (!(await f.count())) return;
		await pick(f.locator('select'), 'Student film'); await press(f, 'Add these questions');
	});
	await step('school: a production', async () => {
		await p.goto('/admin/p/productions');
		if (await has(p, 'The Last Bus')) return;
		const f = p.locator('#new');
		await f.locator('[name=title]').fill('The Last Bus'); await pick(f.locator('[name=borrower]'), 'Ben Ortiz');
		await f.locator('[name=starts_on]').fill(day(6)); await f.locator('[name=ends_on]').fill(day(8));
		if (await f.locator('[name=about]').count()) await f.locator('[name=about]').fill('A five-minute short about the night bus, shot around the school.');
		await pick(f.locator('[name=class]'), 'Video Production 1');
		for (const s of await f.locator('input[required],textarea[required]').all()) if (!(await s.inputValue())) await s.fill(/course|class/i.test(await s.evaluate((e) => e.labels?.[0]?.textContent ?? '')) ? 'Video Production 1' : 'Rosa Diaz');
		await press(p, 'Next: add its scenes');
		console.log('      at', p.url(), await words(p));
	});
	for (const [who, gear, n, a, b] of [['Cy Lee', 'Tripod', '1', 0, 4], ['Dana Kim', 'Shotgun microphone', '1', 4, 5], ['Farah Aziz', 'Mirrorless camera', '1', 5, 6], ['Eli Stone', 'LED light panel', '2', 0, 1]]) await step(`school: ${who} books`, async () => {
		await p.goto('/admin/bookings?show=all'); if (await has(p, who)) return;
		await p.goto('/admin/bookings/new'); const s = p.locator('select[name=borrower]'); await pick(s, who);
		const t = p.locator('input[type=datetime-local]'); await t.nth(0).fill(open_(a, '15:00')); await t.nth(1).fill(open_(b, '15:00')); await p.waitForTimeout(700);
		await p.getByLabel(gear, { exact: true }).first().fill(n); await press(p, 'Book it');
		if (!/\/bookings\/\d+/.test(p.url())) throw new Error('not booked: ' + (await p.locator('[aria-invalid=true]').evaluateAll((e) => e.map((x) => document.getElementById((x.getAttribute('aria-describedby') ?? '').split(' ').at(-1))?.textContent).join(' '))));
	});
	await step('school: a hold', async () => {
		await p.goto('/admin/p/holds'); if (!(await has(p, 'Nobody is on hold'))) return;
		const f = p.locator('form[id^=f-hold]'); await open(p); await pick(f.locator('[name=borrower]'), 'Eli Stone'); await f.locator('[name=until]').fill(day(7)); await f.locator('[name=note]').fill('Owes a battery from the spring project.'); await press(f, 'Put on hold');
	});
	await step('school: a handoff', async () => {
		await p.goto('/admin/p/handoff'); if ((await has(p, 'Cy Lee')) || (await has(p, 'Ada Park'))) return;
		await p.goto('/admin/p/handoff/new?booking=1'); const f = p.locator('#ask'); await pick(f.locator('[name=borrower]'), 'Cy Lee'); await f.locator('[name=planned]').fill(day(1, '13:00')); await f.locator('[name=note]').fill('Meeting in the media room'); await press(f, 'Approve the handoff');
	});
	await step('school: rooms booked', async () => {
		await p.goto('/admin/p/rooms');
		for (const [who, what, d, a, b] of [['Dana Kim', 'Voice-over recording', 4, '13:00', '14:30'], ['Cy Lee', 'Green screen test', 5, '10:00', '11:00']]) { if (await has(p, what)) continue; const f = p.locator('#request'); await pick(f.locator('[name=borrower]'), who); await f.locator('[name=purpose]').fill(what); await f.locator('[name=start]').fill(day(d, a)); await f.locator('[name=end]').fill(day(d, b)); await press(f, 'Book it'); await p.goto('/admin/p/rooms'); }
	});
	await step('school: a break and a closed day', async () => {
		await p.goto('/admin/p/semesters/term?id=1'); if (await has(p, 'No breaks')) { await open(p); const f = p.locator('form:has(button:text-is("Add the break"))'); await f.locator('[name=name]').fill('Spring break'); await f.locator('[name=first_day]').fill(day(60)); await f.locator('[name=last_day]').fill(day(67)); await press(f, 'Add the break'); }
		await p.goto('/admin/p/hours'); if (await has(p, 'None coming up')) { const f = p.locator('#close'); await f.locator('[name=date]').fill(`${new Date().getFullYear() + 1}-01-01`); await f.locator('[name=name]').fill('New Year’s Day'); await press(f, 'Close it'); }
	});
	await step('school: gear to look through', async () => {
		await p.goto('/admin/settings/home'); if (await p.locator('#showList').isChecked()) return;
		await p.locator('#showGear').check(); await p.locator('#showList').check(); await press(p, 'Save the home page'); await need(p, 'Saved');
	});
	await step('school: a service interval', async () => {
		await p.goto('/admin/models'); await p.getByRole('link', { name: 'Camcorder', exact: true }).first().click(); await p.waitForURL(/\/models\/\d+/);
		const f = p.locator('form[action="?/save"]'), times = f.locator('[name=f_maintenance__service_checkouts]'); if (await times.inputValue()) return;
		await times.fill('25'); await f.locator('[name=f_maintenance__service_days]').fill('180'); await press(f, /^Save/);
	});
	await step('school: someone waiting', async () => {
		await p.goto('/admin/p/waitlist'); if (!(await has(p, 'Nobody is waiting'))) return;
		const f = p.locator('form[id^=f-add]'); await pick(f.locator('[name=borrower]'), 'Cy Lee'); await pick(f.locator('[name=gear]'), 'Camcorder'); await f.locator('[name=qty]').fill('6');
		await f.locator('[name=from]').fill(day(1, '09:00')); await f.locator('[name=to]').fill(day(2, '15:00')); await press(f, 'Add to the waitlist');
	});
	// Last, so nothing above has one booking more.
	await step('school: tags on a kit, and a read to check', async () => {
		await install(p, ['tags']);
		await p.goto('/admin/p/tags/read'); if (await latestRead(p)) return;
		await p.goto('/admin/settings/plugins/tags'); await p.locator('[name=reader]').selectOption('keyboard'); await press(p, /^Save/);
		const epc = (n) => 'E28011700000020F' + (0x7a1c40 + n * 7).toString(16).toUpperCase().padStart(8, '0');
		await p.goto('/admin/kits/1'); const codes = [...new Set((await p.locator('main a.code').allInnerTexts()).map((x) => x.trim()))]; const kit = (await p.locator('main .code').first().innerText()).trim();
		await p.goto('/admin/p/tags/add?kit=1'); const enter = async (x) => { await p.locator('#code').fill(x); await p.keyboard.press('Enter'); await p.waitForTimeout(400); };
		const all = [kit, ...codes.filter((c) => c !== kit)]; if (!(await has(p, epc(0)))) for (const [i, c] of all.entries()) { if (i) await enter(c); await enter(epc(i)); }
		await p.goto('/admin/bookings/new'); await pick(p.getByLabel('Student', { exact: true }), 'Dana Kim'); await p.getByLabel(/^Camera kit/).first().fill('1'); await p.getByLabel('Light stand', { exact: true }).fill('2');
		const back = p.locator('input[type=datetime-local]').nth(1); // The first day from tomorrow the school is open.
		if ((await p.locator('input[type=datetime-local]').first().inputValue()).slice(11) > '16:45') await p.locator('input[type=datetime-local]').first().fill(day(0, '16:00')); // Run in the evening, it is closed now.
		for (let n = 1; n < 9 && !/bookings\/\d+/.test(p.url()); n++) { await back.fill(day(n, '15:00')); await p.getByRole('button', { name: 'Book it', exact: true }).click(); await p.waitForURL(/bookings\/\d+/, { timeout: 1500 }).catch(() => {}); }
		const id = p.url().match(/bookings\/(\d+)/)[1];
		await p.goto('/admin/p/tags/read?way=out&booking=' + id); await press(p, 'Show the numbers'); await p.locator('#tags').fill([...all.map((_, i) => epc(i)), 'E2801170000002FF1A2B3C4D'].join('\n')); await press(p, 'Next: check out'); await need(p, 'Camera kit 1');
	});
	await p.context().close();
};
const rental = async () => {
	const p = await session('rental');
	await step('rental: its plugins', () => install(p, [...HOME.rental, 'waitlist']));
	// The gallery's script turns the two agreements on here for a picture of its own; this rental house signs terms instead.
	await step('rental: no agreements', async () => { for (const id of ['checkout-agreement', 'user-agreement']) { await p.goto('/admin/settings/plugins/' + id); const b = p.getByRole('button', { name: /^Uninstall/ }).first(); for (let i = 0; i < 2 && (await b.count()); i++) await press(p, /^Uninstall/); } });
	const day = await dayer(p);
	await step('rental: emails', async () => {
		for (const [name, email] of [['Ada Park', 'ada@harborlight.example'], ['Ben Ortiz', 'ben@example.com'], ['Maya Chen', 'maya@example.com'], ['Leo Grant', 'leo@example.com'], ['Noor Haddad', 'noor@example.com']]) await mail(p, name, email);
	});
	await fieldsAndPlaces(p, 'rental', [['Warranty ends', 'date', ''], ['Condition', 'select', 'New\nGood\nWorn']], ['Cage A', 'Cage B', 'Repair bench', 'Truck 1']);
	await step('rental: a project', async () => {
		await p.goto('/admin/p/projects'); if (await p.locator('main a[href*="/admin/p/projects/project?id="]').count()) return;
		const f = p.locator('#new'); await f.locator('[name=name]').fill('Harbor Lights feature'); await pick(f.locator('[name=type]'), 'Feature film');
		await pick(f.locator('[name=borrower]'), 'Ada Park'); await pick(f.locator('[name=company]'), 'Harbor Light Films'); await f.locator('[name=location]').fill('Pier 7, Port Ellis'); await press(f, 'Make the project'); await p.goto('/admin/p/projects'); if (!(await p.locator('main a[href*="/admin/p/projects/project?id="]').count())) throw new Error(await words(p));
	});
	await step('rental: its jobs', async () => {
		await p.goto('/admin/p/projects'); await p.locator('main a[href*="/admin/p/projects/project?id="]').first().click(); await p.waitForURL(/id=\d+/); const at = p.url();
		for (const [n, name] of [['1', 'Camera prep'], ['2', 'Shoot']]) {
			await p.goto(at); if (await p.getByRole('link', { name: new RegExp(name) }).count()) continue;
			await p.evaluate(() => document.querySelectorAll('main details').forEach((d) => (d.open = true)));
			await p.getByLabel('Rental number').fill(n); await p.getByLabel('Job name').last().fill(name); await press(p, 'Add it to the project');
		}
	});
	await step('rental: services and a delivery', async () => {
		for (const [n, unit, r, c] of [['Camera technician', 'A day', '350.00', '220.00'], ['Overtime', 'An hour', '65.00', '45.00'], ['Van delivery', 'Each', '85.00', '40.00'], ['Prep and test', 'An hour', '60.00', '35.00']]) { await p.goto('/admin/p/projects/services'); if (await has(p, n)) continue; const f = p.locator('#add'); await f.locator('[name=name]').fill(n); const u = f.locator('[name=unit]'); const opts = (await u.locator('option').allTextContents()).map((x) => x.trim()); await u.selectOption({ label: opts.find((o) => o === unit) ?? opts.at(-1) }); await f.locator('[name=rate]').fill(r); await f.locator('[name=cost]').fill(c); await press(f, 'Add the service'); }
		await p.goto('/admin/p/projects/runs'); if (!(await has(p, 'Nothing to deliver'))) return;
		await p.goto('/admin/p/projects'); await p.locator('main a[href*="/admin/p/projects/project?id="]').first().click(); await p.waitForURL(/id=\d+/); await open(p); const f = p.locator('form:has(button:text-is("Plan it"))');
		await f.locator('[name=booking]').selectOption({ index: 1 }); await f.locator('[name=address]').fill('Pier 7, Port Ellis\nGate code 0412, ask for Ada'); await f.locator('[name=start]').fill(day(0, '13:00')); await f.locator('[name=end]').fill(day(0, '15:00')); await f.locator('[name=cost]').fill('40.00'); await press(f, 'Plan it');
	});
	await step('rental: the AI helper is set up', async () => {
		await p.goto('/admin/settings/plugins/assistant'); const e = p.locator('[name=endpoint]'); if (await e.inputValue()) return;
		await e.fill('http://127.0.0.1:6204/v1'); await p.locator('[name=model]').fill('llama3.2:3b'); await press(p, /^Save AI booking/);
	});
	await step('rental: a calendar feed', async () => { await p.goto('/admin/p/calendar/feeds'); if (!(await has(p, 'No feed links'))) return; await p.locator('#make [name=label]').fill('Front desk phone'); await press(p, 'Make a feed link'); });
	await step('rental: someone waiting', async () => {
		await p.goto('/admin/p/waitlist'); if (!(await has(p, 'Nobody is waiting'))) return;
		const f = p.locator('form[id^=f-add]'); await pick(f.locator('[name=borrower]'), 'Leo Grant'); await pick(f.locator('[name=gear]'), 'Camcorder'); await f.locator('[name=qty]').fill('8');
		await f.locator('[name=from]').fill(day(1, '09:00')); await f.locator('[name=to]').fill(day(2, '17:00')); await press(f, 'Add to the waitlist');
	});
	await step('rental: a quote', async () => {
		await p.goto('/admin/p/pricing/quotes'); if (await p.locator('main table tbody tr').count()) return;
		await p.goto('/admin/p/pricing/quote?booking=5'); await press(p, 'Make a quote'); console.log('      at', p.url());
	});
	await step('rental: a purchase order', async () => {
		await p.goto('/admin/p/supply/orders'); if (await p.locator('main table tbody tr').count()) return;
		const f = p.locator('form[id^=f-newOrder]'); await f.locator('[name=note]').fill('For the spring season'); await press(f, 'Start the order'); const l = p.locator('form[id^=f-addLine]'); if (await l.count()) { await pick(l.locator('[name=gear]'), 'SD card'); for (const [k, v] of [['qty', '10'], ['cost', '24.00'], ['unit', '24.00'], ['price', '24.00']]) if (await l.locator(`[name=${k}]`).count()) await l.locator(`[name=${k}]`).fill(v); await press(l, 'Add the line'); }
	});
	await step('rental: where the shop is and who runs it', async () => {
		const add = async (button, values, sel = {}) => {
			await p.goto('/admin/p/storefront'); await open(p); if (await has(p, Object.values(values)[0])) return;
			const f = p.locator(`form:has(button:text-is("${button}"))`);
			for (const [k, v] of Object.entries(values)) await f.locator(`[name=${k}]`).fill(v);
			for (const [k, v] of Object.entries(sel)) await f.locator(`[name=${k}]`).selectOption(v);
			await press(f, button);
		};
		await add('Add the location', { street: '120 Pine Ave', name: 'Main counter', city: 'Port Ellis', region: 'CA', postal: '90000', phone: '(555) 010-0142', hours: 'Monday to Friday, 9 AM to 5 PM' });
		await add('Add them', { name: 'Jordan Avery', role: 'Founder', bio: 'Jordan ran camera departments for ten years, then opened the counter that was missing.' }, { kind: 'founder' });
		await add('Add them', { name: 'Robin Hale', role: 'Rental manager', bio: 'Robin checks every kit before it goes out.' }, { kind: 'staff' });
	});
	await step('rental: packages', async () => {
		await install(p, ['packages']);
		const made = [];
		for (const [name, price, about, gear, copy] of [
			['Interview package', '140', 'One camera, one light and clean sound for a two-person crew.', { Camcorder: 1, Tripod: 1, 'LED light panel': 1, 'Light stand': 1, 'Wireless lavalier kit': 1, Headphones: 1 }],
			['Two-camera package', '260', 'Two angles and two lights, for a panel or a live show.', { Camcorder: 2, Tripod: 2, 'LED light panel': 2, 'Light stand': 2, 'Shotgun microphone': 1 }, 'Interview package'],
			['Small stage package', '390', 'Lights, stands and sound for a day on a small stage.', { 'LED light panel': 3, 'Light stand': 4, 'Reflector 5-in-1': 2, 'Green screen backdrop': 1, 'XLR cable 25 ft': 6, 'Boom pole': 1 }, 'Two-camera package']
		]) {
			await p.goto('/admin/p/packages'); if (await p.getByRole('link', { name, exact: true }).count()) continue;
			const f = p.locator('form:has(button:text-is("Make the package"))'); await f.locator('[name=name]').fill(name); await f.locator('[name=price]').fill(price); if (copy) await pick(f.locator('[name=copy]'), copy); await press(f, 'Make the package'); await p.waitForURL(/package\?id=/);
			for (const [thing, n] of Object.entries(gear)) { const g = p.locator('form:has(button:text-is("Add to the package"))'); await pick(g.locator('[name=part]'), thing); await g.locator('[name=qty]').fill(String(n)); await press(g, 'Add to the package'); }
			const d = p.locator('form:has([name=online])'); await d.locator('[name=words]').fill(about); await d.locator('[name=online]').check(); await press(d, /^Save/); made.push(name);
		}
	});
	await step('rental: a phone signed in', async () => {
		await p.goto('/admin/settings/plugins/api'); const on = p.getByLabel('People can sign in from an app');
		if (!(await on.isChecked())) { await on.check(); await press(p, /^Save API/); await need(p, 'settings saved'); }
		await p.goto('/admin/p/api/connect'); if (await has(p, 'Counter phone')) return;
		await press(p, 'Make a code'); const code = await p.locator('#reveal-value').inputValue();
		const r = await p.request.post('/api/v1/connect', { data: { code, device: 'Counter phone' } }); if (!r.ok()) throw new Error('answered ' + r.status());
	});
	await step('rental: a consignment', async () => {
		await p.goto('/admin/p/supply/consignments'); if (await p.locator('main table tbody tr').count()) return;
		const f = p.locator('form[id^=f-consign]'); await pick(f.locator('[name=owner]'), 'Harbor Light Films'); await pick(f.locator('[name=gear]'), 'Gimbal');
		const h = await (await p.request.get('/admin/items?q=Gimbal')).text(); await f.locator('[name=codes]').fill(/class="code[^"]*"[^>]*>([0-9A-Z]{6})</.exec(h)[1]);
		await f.locator('[name=percent]').fill('60'); await f.locator('[name=start]').fill(day(0)); await press(f, 'Consign it');
		if (!(await p.locator('main table tbody tr').count())) throw new Error((await p.locator('main').innerText()).slice(0, 250));
	});
	await p.context().close();
};
setTimeout(() => { console.log('Stopped after 110 seconds: run it again, it goes on from there.'); process.exit(1); }, 110_000).unref();
await Promise.all([school(), rental()]);
await close();
console.log(bad ? `${bad} steps failed` : 'All in.');
