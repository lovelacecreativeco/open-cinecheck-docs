// Adds what came after the first seeding tool: staff with roles, bills, deals, time off, goals, a second count, what is
// owed for gear, label designs and the print list, and email that goes to a pretend mail server. Run it after tools/seed.mjs.
// Each step looks for its own result first, so it can be run again.
//   MAIL_PORT: the pretend mail server's port on this computer (without it, email stays off)
import { session, close, settle, PASSWORD } from './lib.mjs';
let bad = 0;
const step = async (label, fn) => { try { await fn(); console.log('ok   ', label); } catch (e) { bad++; console.log('FAILED', label, '|', String(e.message).split('\n').slice(0, 3).join(' ').slice(0, 260)); } };
const has = async (p, t) => (await p.locator('main').getByText(t).count()) > 0;
const pick = async (sel, start) => { const o = (await sel.locator('option').allTextContents()).find((x) => x.trim().startsWith(start)); if (o === undefined) throw new Error('no choice ' + start); await sel.selectOption({ label: o.trim() }); };
const open = (p) => p.evaluate(() => document.querySelectorAll('main details').forEach((d) => (d.open = true)));
const go = async (p, path) => { await p.goto(path); await settle(p); await open(p); await p.waitForTimeout(100); };
const press = async (p, scope, name) => { const b = scope.getByRole('button', { name }).first(); const post = p.waitForResponse((r) => r.request().method() === 'POST', { timeout: 4000 }).catch(() => null); await b.click(); await post; await p.waitForTimeout(350); await settle(p); const e = await p.locator('main [role=alert], main .error').allInnerTexts(); if (e.some((x) => x.trim())) throw new Error('said: ' + e.join(' ').replace(/\s+/g, ' ').slice(0, 200)); };
const fill = async (f, values) => { for (const [k, v] of Object.entries(values)) await f.locator(`[name=${k}]`).fill(v); };
const install = async (p, ids) => { for (const id of ids) { await p.goto('/admin/settings/plugins/' + id); const b = p.getByRole('button', { name: /^Install/ }).first(); if (await b.count()) await press(p, p, /^Install/); } };
const dayer = async (p) => { await p.goto('/admin/bookings/new'); const t = (await p.locator('input[type=datetime-local]').first().inputValue()).slice(0, 10); return (n) => new Date(Date.parse(t + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10); };
const setting = async (p, plugin, name) => { await go(p, '/admin/settings/plugins/' + plugin); const c = p.locator(`main [name=${name}]`); if (await c.isChecked()) return; await c.check(); await press(p, p, /^Save/); };

const mailer = async (p, from) => {
	const port = process.env.MAIL_PORT; if (!port) return;
	await go(p, '/admin/settings/email'); const f = p.locator('main form[action="?/save"]').first();
	if ((await f.locator('[name=smtp_port]').inputValue()) !== port || !(await f.locator('[name=via][value=smtp]').isChecked())) {
		await f.locator('[name=via][value=smtp]').check(); await fill(f, { from, smtp_host: '127.0.0.1', smtp_port: port }); await f.locator('[name=smtp_security]').selectOption('none'); await press(p, f, /^Save/);
	}
	await go(p, '/admin/settings/email'); const t = p.locator('main form[action="?/test"]'); await fill(t, { to: 'desk@example.org' }); await press(p, t, 'Send a test');
};
const staff = async (p, roles, people) => {
	await go(p, '/admin/settings/roles'); const f = p.locator('form[action="?/ready"]');
	if (await f.count()) { let any = 0; for (const r of roles) { const c = f.locator(`[name=role][value=${r}]`); if ((await c.count()) && !(await c.isDisabled())) { await c.check(); any++; } } if (any) await press(p, f, 'Add the ticked roles'); }
	for (const [sname, semail, role] of people) { await go(p, '/admin/settings/people'); if (await has(p, sname)) continue; const a = p.locator('form[action="?/staff"]'); await fill(a, { sname, semail, spassword: PASSWORD }); await pick(a.locator('[name=srole]'), role); await press(p, a, 'Add'); }
};

const rental = async () => {
	const p = await session('rental'), day = await dayer(p);
	await step('rental: reports', () => install(p, ['insights', 'dashboards']));
	await step('rental: roles and staff', () => staff(p, ['counter', 'driver', 'accounting'], [['Robin Hale', 'robin@example.org', 'Counter'], ['Jo Reed', 'jo@example.org', 'Driver']]));
	await step('rental: email', () => mailer(p, 'Harbor Rentals <desk@example.org>'));
	await step('rental: more time and joining the waitlist', async () => { await setting(p, 'portal', 'more_time'); await setting(p, 'waitlist', 'self_join'); await setting(p, 'incidents', 'from_account').catch(() => {}); });
	await step('rental: bills', async () => {
		for (const [number, off, due, net, tax, what] of [['BC-4471', -9, 6, '240.00', '18.60', 'SD cards'], ['BC-4502', -3, 27, '180.00', '', 'Two lights for a week']]) {
			await go(p, '/admin/p/supply/bills?show=all'); if (await has(p, number)) continue;
			await go(p, '/admin/p/supply/add-bill'); const f = p.locator('form[id^=f-add]'); await f.locator('[name=supplier]').selectOption({ index: 0 }); await fill(f, { number, billed_on: day(off), due_on: day(due), net, tax, what }); await press(p, f, 'Save it');
			const ok = p.getByRole('button', { name: /^Approve/ }).first(); if (number === 'BC-4471' && (await ok.count())) await press(p, p, /^Approve/);
		}
	});
	await step('rental: time off', async () => {
		for (const [who, from, to, kind, note, yes] of [['Robin Hale', 12, 16, 'Vacation', 'A week by the sea', 0], ['Jo Reed', 5, 5, 'Personal', '', 1]]) {
			await go(p, '/admin/p/staffing/leave'); if ((await p.locator('main table').getByText(who).count()) > 1) continue;
			const f = p.locator('#ask-form'); await pick(f.locator('[name=who]'), who); await fill(f, { from: day(from), to: day(to), note }); await pick(f.locator('[name=kind]'), kind); const a = f.locator('[name=approved]'); if ((await a.isChecked()) !== !!yes) await a.click(); await press(p, f, 'Save it');
		}
		await go(p, '/admin/p/staffing/leave'); const f = p.locator('#allow-form'); await pick(f.locator('[name=who]'), 'Robin Hale'); await fill(f, { days: '15' }); await press(p, f, 'Save');
	});
	await step('rental: shifts for others', async () => {
		for (const [who, d, a, b] of [['Robin Hale', 'Tuesday', '9:00 am', '1:00 pm'], ['Robin Hale', 'Thursday', '1:00 pm', '5:00 pm']]) { await go(p, '/admin/p/staffing/schedule'); if ((await p.locator('main').getByText(who).count()) > 4) break; const f = p.locator('#add-shift-form'); await pick(f.locator('[name=who]'), who); await pick(f.locator('[name=day]'), d); await pick(f.locator('[name=start]'), a); await pick(f.locator('[name=end]'), b); await press(p, f, 'Add the shift'); }
	});
	await step('rental: the week is published', async () => { await go(p, '/admin/p/staffing/schedule'); if (await p.getByRole('button', { name: 'Publish the week' }).count()) await press(p, p, 'Publish the week'); });
	await step('rental: a task for Robin', async () => { await go(p, '/admin/p/tasks?show=all'); if (await has(p, 'Call Bayside about the lights')) return; const a = p.getByRole('link', { name: 'Add a task' }).first(); if (await a.count()) await a.click(); await p.waitForTimeout(400); await open(p); const f = p.locator('main form:has([name=title]), main form:has([name=what])').first(); await f.locator('[name=title], [name=what]').first().fill('Call Bayside about the lights'); await pick(f.locator('select').filter({ hasText: 'Robin Hale' }).first(), 'Robin Hale'); await press(p, f, /^(Add|Save)/); });
	await step('rental: deals', async () => {
		for (const [name, company, value, stage, off, notes] of [['Harbor Lights, second week', 1, '1850.00', 'Quote sent', 4, ''], ['Music video on the pier', 0, '640.00', 'Talking', 9, 'Two cameras and the small lights'], ['Company film, spring', 1, '2400.00', 'Talking', 20, ''], ['School play, three nights', 0, '420.00', 'New', 14, 'Asked by phone'], ['Interview series', 0, '960.00', 'New', -1, '']]) {
			await go(p, '/admin/p/crm/deals'); if (await has(p, name)) continue;
			await go(p, '/admin/p/crm/deal'); const f = p.locator('form[id^=f-save]'); await fill(f, { name, value, close_on: day(off), notes }); if (company) await f.locator('[name=company]').selectOption({ index: 1 }); await pick(f.locator('[name=stage]'), stage); await pick(f.locator('[name=owner]'), 'Sam Rivera'); await f.getByRole('button', { name: /^(Add|Save)/ }).last().click(); await p.waitForTimeout(500);
		}
	});
	await step('rental: a goal, an alert and a report by email', async () => {
		await go(p, '/admin/p/dashboards/tracking');
		if (await has(p, 'No goals yet')) { const f = p.locator('form[action="?/goal"]'); await pick(f.locator('[name=figure]'), 'Rentals picked up'); await fill(f, { target: '60' }); await press(p, f, 'Set the goal'); await go(p, '/admin/p/dashboards/tracking'); }
		if (await has(p, 'No alerts yet')) { const f = p.locator('form[action="?/alert"]'); await pick(f.locator('[name=figure]'), 'Overdue now'); await fill(f, { than: '5' }); await f.locator('[type=checkbox][name^=to_]').first().check(); await press(p, f, 'Set the alert'); await go(p, '/admin/p/dashboards/tracking'); }
		const f = p.locator('form[action="?/add"]'); if (!(await has(p, 'Every Monday')) && !(await has(p, 'Every week on'))) { await pick(f.locator('[name=report]'), 'Money'); await pick(f.locator('[name=freq]'), 'Every week'); await pick(f.locator('[name=hour]'), '8 AM'); await f.locator('[type=checkbox][name^=to_]').first().check(); await press(p, f, 'Schedule it'); }
	});
	await step('rental: a website key', async () => { await go(p, '/admin/p/api/websites'); if (await has(p, 'Harbor website')) return; const f = p.locator('#make-site'); await fill(f, { name: 'Harbor website', origins: 'https://www.harbor.example' }); await press(p, f, 'Make the website key'); });
	await p.context().close();
};
const school = async () => {
	const p = await session('school'), day = await dayer(p);
	await step('school: roles and staff', () => staff(p, ['lab_tech', 'student_worker'], [['Jo Reed', 'jo@example.org', 'Lab Tech'], ['Lee Winter', 'lee@example.org', 'Student Worker']]));
	await step('school: email', () => mailer(p, 'Northside High Media <media@example.org>'));
	await step('school: picture search', () => install(p, ['picture-search']));
	await step('school: counted regularly', async () => { for (const [scope, every, off] of [['Category: Cameras', 'Every month', 11], ['Everything', 'Every six months', 80]]) { await go(p, '/admin/p/audits/regular'); if ((await p.locator('main').getByText(scope.replace('Category: ', ''), { exact: false }).count()) > 2) continue; const f = p.locator('#plan'); await pick(f.locator('[name=scope]'), scope); await pick(f.locator('[name=every]'), every); await fill(f, { first: day(off) }); await press(p, f, 'Add it'); } });
	await step('school: a production being written', async () => { await go(p, '/admin/p/productions'); if (await p.locator('main a[href*="/productions/draft?id="]').count()) return; const f = p.locator('main form:has([name=title])').first(); await fill(f, { title: 'The Long Way Home', q1: 'Documentary', q2: 'Eli Stone' }); await pick(f.locator('[name=borrower]'), 'Eli Stone'); await press(p, f, /^Next/); });
	await step('school: owed for gear', async () => { await go(p, '/admin/p/incidents/owed'); if (!(await has(p, 'Nobody owes anything'))) return; await go(p, '/admin/p/incidents/incident?id=1'); const f = p.locator('main form:has([name=due]):has([name=borrower])'); await pick(f.locator('[name=borrower]'), 'Ben Ortiz'); await fill(f, { amount: '45.00', due: day(14), note: 'Agreed at the counter' }); await press(p, f, 'Write it down'); });
	await step('school: labels to print', async () => { await go(p, '/admin/p/audits/run?id=1'); const f = p.locator('main form:has([name=missing])'), t = f.locator('input[type=checkbox]:not([name=missing])'); for (const i of [1, 3, 5, 8]) await t.nth(i).check(); await press(p, f, 'Put on the print list'); });
	await p.context().close();
};
setTimeout(() => { console.log('Stopped after 110 seconds: run it again, it goes on from there.'); process.exit(1); }, 110_000).unref();
await Promise.all([school(), rental()]);
await close();
console.log(bad ? `${bad} steps failed` : 'All in.');
