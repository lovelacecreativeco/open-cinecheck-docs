import { latestRead } from './lib.mjs';
// Every still picture on the site: [name, sample program, address, options]. The name is the file under
// static/img/shots. Options: phone (a phone picture too), h (tallest, in px), clip (crop to this), open (folds to open,
// by their words), prep (something to do first), guest (not signed in).
const R = 'rental', S = 'school';
const first = (sel) => async (page) => { await page.locator(sel).first().click(); await page.waitForLoadState('load'); };
/** As the people in front of it see it: locked, with no menu (o.own: its own sign-in, so no other picture is locked). */
const lock = async (page) => { await page.getByRole('button', { name: /^Lock this screen/ }).first().click(); await page.waitForLoadState('load'); await page.waitForTimeout(300); };
/** New booking with the second package opened. */
const opened = async (page) => {
	const d = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
	await page.goto(`/admin/bookings/new?pickup=${d(24)}T10:00&return=${d(26)}T15:00`);
	const t = page.locator('details.inside > summary'); await t.nth(1).click();
};
/** A cart with a package, opened, and a thing beside it. */
const packed = async (page) => {
	// A Tuesday to Thursday about seven weeks on: the counter is shut at weekends.
	const n = 52 + ((9 - new Date(Date.now() + 52 * 864e5).getUTCDay()) % 7), d = (k) => new Date(Date.now() + k * 864e5).toISOString().slice(0, 10);
	for (const [name, at] of [['Interview package', '/packages'], ['Gimbal stabilizer', '/gear']]) {
		await page.goto(`${at}?from=${d(n)}&to=${d(n + 2)}`);
		await page.locator('li.product', { hasText: name }).getByRole('button').first().click(); await page.getByText(/in your cart|added/i).first().waitFor();
	}
	await page.goto('/cart'); await page.locator('li.line summary').first().click();
};
/** A case half read: a typing reader's keys, all but the last piece's. The numbers are the ones tools/seed.mjs gave them. */
const epc = (n) => 'E28011700000020F' + (0x7a1c40 + n * 7).toString(16).toUpperCase().padStart(8, '0');
const reading = async (page) => { await page.getByText('Listening. Hold').waitFor(); for (let i = 0; i < 40; i++) { const [have, of] = (await page.locator('.heard .n').innerText()).split(/\s*of\s*/).map(Number); if (of && have >= of - 1) break; await page.keyboard.type(epc(i)); await page.keyboard.press('Enter'); await page.waitForTimeout(700); } };
const firstLock = (sel) => async (page) => { await first(sel)(page); await lock(page); };
const L = { own: 1, prep: lock };
// The page's own script may still be starting and shut them again, so wait, open, and look once more.
const unfold = async (page) => { for (const ms of [400, 200]) { await page.waitForTimeout(ms); await page.evaluate(() => document.querySelectorAll('main details').forEach((d) => (d.open = true))); } };
/** The bar at the left with its names; on a phone, the menu opened. */
const named = async (page) => {
	const b = page.getByRole('button', { name: 'Show the names' });
	if (await b.isVisible()) { await b.click(); await page.waitForTimeout(500); await page.mouse.move(900, 600); await page.waitForTimeout(600); } else await page.locator('summary.menu-btn').click();
};
/** The zone these samples run in is for the tools only: the picture shows a likely one. */
const zone = (page) => page.locator('select#time_zone, select[name=time_zone]').first().evaluate((e) => { e.value = 'America/Los_Angeles'; });
/** The pretend mail server's address is this computer's: the picture shows a likely one. */
const mailbox = (page) => page.evaluate(() => { const v = { smtp_host: 'smtp.example.org', smtp_port: '587', smtp_security: 'starttls' }; for (const [k, x] of Object.entries(v)) { const e = document.querySelector(`[name=${k}]`); if (e) e.value = x; } });
/** A list without some of its columns, chosen as anybody would, so the whole of it is in the picture. */
const without = (...columns) => async (p) => {
	await p.locator('.list-tools summary', { hasText: 'Columns' }).first().click();
	const box = p.locator('.list-tools details[open]').first();
	for (const c of columns) { const t = box.getByLabel(c, { exact: true }); if (await t.count()) await t.first().uncheck(); }
	await box.getByRole('button', { name: 'Show these' }).click(); await p.waitForLoadState('load');
};
const slim = without('Still owed', 'Project', 'Company');
/** A list with one of the small windows over it open. */
const dropped = (word) => async (p) => { await p.locator('.list-tools details > summary', { hasText: word }).first().click(); await p.waitForTimeout(300); };
/** What to do about one piece: ticked first, when more than one is out. */
const trouble = async (p) => { const t = p.locator('main form input[type=checkbox][name=item]').first(); if (await t.count()) await t.check(); await p.getByText('Missing or damaged?', { exact: true }).first().click(); await p.waitForURL(/\/problem/); const one = p.locator('main a[href*="item="]').first(); if (await one.count()) { await one.click(); await p.waitForLoadState('load'); } };
const model = async (p) => { await p.getByRole('link', { name: 'Camcorder', exact: true }).first().click(); await p.waitForURL(/\/models\/\d+/); };
export const LIST = [
	// First run and signing in
	['core/setup', 'fresh', '/admin/setup', { phone: 1, guest: 1, h: 1500 }],
	['core/signin', R, '/admin/signin', { phone: 1, guest: 1 }],
	// The counter
	['core/home', R, '/', { phone: 1, guest: 1, h: 2200 }], ['core/home-school', S, '/', { phone: 1, guest: 1, h: 1500 }], ['core/gear-list', S, '/gear', { phone: 1, guest: 1, h: 1300 }], ['settings/home-page', S, '/admin/settings/home', { h: 2100 }],
	['core/staff-home', R, '/admin', { phone: 1, h: 1500 }], ['core/staff-home-school', S, '/admin', { h: 1500 }], ['core/home-edit', R, '/admin?edit=1', { phone: 1, h: 1300 }], ['core/home-add', R, '/admin?edit=add', { h: 1100 }],
	['core/menu', R, '/admin/items', { phone: 1, own: 1, prep: async (p) => { await without('Kit')(p); await named(p); } }], ['core/find', R, '/admin', { phone: 1, h: 860, prep: async (p) => { await p.waitForTimeout(600); await p.keyboard.press('Control+k'); await p.keyboard.type('cam', { delay: 40 }); await p.getByRole('dialog', { name: 'Find' }).getByRole('link').first().waitFor(); await p.waitForTimeout(500); } }],
	['core/me', R, '/admin/me', { phone: 1, h: 1500 }], ['core/second-step', R, '/admin/me', { phone: 1, clip: 'section:has(form[action*="addPasskey"])', max: 1500, prep: async (p) => { await p.waitForTimeout(400); for (const s of await p.locator('section:has(form[action*="addPasskey"]) summary').all()) await s.click(); } }], ['core/second-step-roles', R, '/admin/settings/roles', { clip: 'section:has(form[action*="second"])' }],
	['core/ready-roles', S, '/admin/settings/roles', { h: 1700, prep: unfold, clip: 'section:has(form[action*="ready"])', max: 2000 }], ['core/leaving', R, '/admin/settings/people/2/remove', { phone: 1, h: 1100 }],
	['core/bookings-overdue', R, '/admin/bookings?show=overdue', { h: 900, prep: slim }], ['core/scan-commands', R, '/admin/scan/commands', { h: 1100 }],
	['core/scan', R, '/admin/scan', { phone: 1 }], ['core/who', R, '/admin/who', { phone: 1 }], ['core/who-school', S, '/admin/who'],
	['core/bookings', R, '/admin/bookings', { phone: 1, prep: slim }], ['core/bookings-all', R, '/admin/bookings?show=all', { prep: slim }],
	['core/booking-out', R, '/admin/bookings/1', { phone: 1, h: 1700 }], ['core/booking-reserved', R, '/admin/bookings/5', { phone: 1, h: 1500 }], ['core/booking-school', S, '/admin/bookings/1', { h: 1500 }],
	['core/booking-new', R, '/admin/bookings/new', { phone: 1, h: 1500 }], ['core/booking-new-school', S, '/admin/bookings/new', { h: 1500 }],
	['core/problem', R, '/admin/bookings/1', { prep: trouble }], ['core/kiosk', S, '/admin/p/lab-checkin/kiosk?lab=1', { phone: 1, own: 1, prep: async (p) => { await lock(p); await p.goto('/admin/kiosk'); } }],
	['core/paper', R, '/admin/paper', { phone: 1, h: 1500 }], ['core/scan-earlier', R, '/admin/scan', { phone: 1, prep: async (p) => { const d = new Date(Date.now() - 3 * 3600e3); await p.goto(`${new URL(p.url()).origin}/admin/scan?came=${d.toLocaleString('sv-SE', { timeZone: process.env.ZONE || undefined }).slice(0, 16).replace(' ', 'T')}&why=app_down`); } }],
	['core/person-merge', R, '/admin/borrowers/2/merge?with=3'], ['settings/status', R, '/admin/settings/status', { phone: 1 }], ['settings/activity', R, '/admin/settings/activity?kind=scans', { phone: 1 }],
	// People
	['core/people-list', R, '/admin/borrowers', { phone: 1 }], ['core/person', R, '/admin/borrowers/1', { phone: 1, h: 1600 }], ['core/person-school', S, '/admin/borrowers/1', { h: 1600 }], ['core/person-new', R, '/admin/borrowers/new', { phone: 1 }],
	// Catalog
	['core/models', R, '/admin/models', { phone: 1 }], ['core/model', R, '/admin/models', { phone: 1, h: 1700, prep: async (p) => { await p.getByRole('link', { name: 'Camcorder', exact: true }).first().click(); await p.waitForURL(/\/models\/\d+/); } }],
	['core/model-free', R, '/admin/models', { prep: model, clip: 'section:has(#free-h)' }],
	// Every list: the columns, the filters and the order
	['core/list-columns', R, '/admin/items', { phone: 1, h: 900, prep: dropped('Columns') }], ['core/list-filters', R, '/admin/items', { phone: 1, h: 900, prep: dropped('Filter') }], ['core/list-last-name', S, '/admin/borrowers?sort=name.last', { h: 900 }],
	['core/items', R, '/admin/items', { phone: 1 }], ['core/items-out', R, '/admin/items?status=out'], ['core/items-find', R, '/admin/items?q=camc'],
	['core/item', R, '/admin/items?status=out', { phone: 1, h: 1500, prep: async (p) => { await p.locator('main td.lead a').first().click(); await p.waitForURL(/\/items\/\d+/); } }],
	['core/item-edit', R, '/admin/items/1', { h: 1500, prep: first('main a.part-edit') }],
	['core/kits', S, '/admin/kits', { phone: 1 }], ['core/kit', S, '/admin/kits/1', { phone: 1, h: 1500 }], ['core/kit-models', S, '/admin/kits/models', { phone: 1 }], ['core/kit-model', S, '/admin/kits/models/1', { h: 1500 }],
	['core/labels', S, '/admin/labels', { phone: 1 }], ['core/labels-design', S, '/admin/labels/design', { phone: 1, h: 1500 }], ['core/labels-list', S, '/admin/labels?what=waiting', { h: 1200 }],
	['core/sheets', S, '/admin/sheets', { phone: 1 }], ['core/sheets-items', S, '/admin/sheets?sheet=items', { h: 1500 }], ['core/sheets-people', S, '/admin/sheets?sheet=borrowers', { h: 1500 }],
	// Settings
	['settings/general', S, '/admin/settings/general', { phone: 1, h: 1700, prep: zone }], ['settings/keep', S, '/admin/settings/keep', { h: 1500 }], ['settings/email-automatic', R, '/admin/settings/email/automatic', { h: 1300 }], ['settings/email-recent', R, '/admin/settings/email', { clip: 'section:has(#recent-h), section:has(h2:text("Recent email"))' }],
	['settings/email', S, '/admin/settings/email', { phone: 1, h: 1700, prep: mailbox }],
	...['', 'colors', 'documents', 'fields', 'locations', 'people', 'roles', 'rules', 'backups', 'guide', 'plugins'].map((k) => [`settings/${k || 'home'}`, S, `/admin/settings${k ? '/' + k : ''}`, { phone: 1, h: k === 'plugins' ? 1300 : 1700 }]),
	['settings/plugins-rental', R, '/admin/settings/plugins?for=rental', { h: 1300 }],
	// Plugins: checkout
	['plugins/quick-checkout', S, '/admin/p/quick-checkout', { phone: 1 }], ['plugins/walk-in', S, '/admin/p/walk-in', { phone: 1 }],
	['plugins/hours', S, '/admin/p/hours', { phone: 1, h: 1500 }], ['plugins/reminders', S, '/admin/p/reminders', { phone: 1, h: 1700 }],
	['plugins/holds', S, '/admin/p/holds', { phone: 1, h: 1500 }], ['plugins/certifications', S, '/admin/p/certifications', { phone: 1, h: 1500 }], ['plugins/certifications-one', S, '/admin/p/certifications/cert?id=1', { h: 1500 }], ['plugins/certifications-person', S, '/admin/p/certifications/borrower?borrower=1', { h: 1300 }],
	['plugins/calendar', R, '/admin/p/calendar', { phone: 1, h: 1500 }], ['plugins/calendar-feeds', R, '/admin/p/calendar/feeds'],
	['plugins/waitlist', S, '/admin/p/waitlist', { phone: 1, h: 1300 }],
	['plugins/handoff', S, '/admin/p/handoff', {}], ['plugins/handoff-new', S, '/admin/p/handoff/new?booking=2', { phone: 1 }],
	['plugins/semesters', S, '/admin/p/semesters', { h: 1500 }], ['plugins/semesters-term', S, '/admin/p/semesters/term?id=1', { h: 1700 }],
	['plugins/assistant-inbox', R, '/admin/p/assistant/inbox'],
	// Kiosks
	['plugins/kiosks', R, '/admin/p/kiosks', { h: 1300 }], ['plugins/kiosks-setup', R, '/admin/p/kiosks', { h: 1700, prep: first('main a[href*="/admin/p/kiosks/setup?k="]') }], ['plugins/kiosks-open', R, '/admin/p/kiosks', { phone: 1, own: 1, prep: firstLock('main a[href*="/admin/p/kiosks/open?k="]') }], ['plugins/kiosks-status', R, '/admin/p/kiosks/status', { phone: 1, ...L }], ['plugins/kiosks-rent', R, '/admin/p/storefront/kiosk', { phone: 1, h: 1500, ...L }],
	// Agreements
	['plugins/checkout-agreement', S, '/admin/p/checkout-agreement', { h: 1400 }], ['plugins/checkout-agreement-sign', S, '/admin/p/checkout-agreement/sign?booking=1', { phone: 1, h: 1700, ...L }],
	['plugins/user-agreement', S, '/admin/p/user-agreement', { h: 1400 }], ['plugins/user-agreement-sign', S, '/admin/p/user-agreement', { phone: 1, h: 1700, own: 1, prep: firstLock('main a[href*="/admin/p/user-agreement/sign?"]') }], ['plugins/user-agreement-kiosk', S, '/admin/p/user-agreement/kiosk', { ...L, phone: 1 }],
	['plugins/terms', R, '/admin/p/terms', { h: 1500 }], ['plugins/terms-edit', R, '/admin/p/terms?edit=1', { h: 1700 }],
	// People and spaces
	['plugins/productions', S, '/admin/p/productions', { phone: 1, h: 1500 }], ['plugins/productions-draft', S, '/admin/p/productions', { h: 1700, prep: first('main a[href*="/productions/draft?id="]') }], ['plugins/productions-form', S, '/admin/p/productions/form', { h: 1700 }],
	['plugins/rooms', S, '/admin/p/rooms', { phone: 1, h: 1500 }], ['plugins/rooms-manage', S, '/admin/p/rooms/manage'],
	['plugins/lab-checkin', S, '/admin/p/lab-checkin', { phone: 1 }], ['plugins/lab-checkin-manage', S, '/admin/p/lab-checkin/manage?lab=1', { h: 1700 }], ['plugins/lab-checkin-kiosk', S, '/admin/p/lab-checkin/kiosk?lab=1', { phone: 1, h: 1300, ...L }],
	['plugins/rosters', S, '/admin/p/rosters', { phone: 1, h: 1600 }], ['plugins/rosters-class', S, '/admin/p/rosters', { h: 1300, prep: first('main a[href*="/admin/p/rosters?class="], main a[href*="/admin/p/rosters/class?"]') }],
	['plugins/time-tracking', S, '/admin/p/time-tracking', { phone: 1 }], ['plugins/time-tracking-hours', S, '/admin/p/time-tracking/hours', { h: 1300 }],
	['plugins/staffing', R, '/admin/p/staffing'], ['plugins/staffing-availability', R, '/admin/p/staffing/availability', { phone: 1, h: 1500 }], ['plugins/staffing-busy', R, '/admin/p/staffing/busy', { phone: 1, h: 1500 }], ['plugins/staffing-schedule', R, '/admin/p/staffing/schedule', { phone: 1, h: 1700 }],
	['plugins/staffing-leave', R, '/admin/p/staffing/leave', { phone: 1, h: 1300 }],
	['plugins/student-workers', S, '/admin/p/student-workers', { h: 1300 }], ['plugins/student-workers-hours', S, '/admin/p/student-workers/hours', { h: 1300 }],
	// Reports and gear care
	['plugins/dashboards', S, '/admin/p/dashboards', { phone: 1, h: 1800 }], ['plugins/dashboards-all', R, '/admin/p/dashboards/all', { h: 1500 }], ['plugins/dashboards-report', R, '/admin/p/dashboards/report?name=core.bookings', { phone: 1, h: 1700 }], ['plugins/dashboards-tracking', R, '/admin/p/dashboards/tracking', { phone: 1, h: 1500 }],
	['plugins/notify', S, '/admin/p/notify', { phone: 1 }], ['plugins/notify-choices', S, '/admin/p/notify/choices', { h: 1300 }],
	['plugins/counter-screen', R, '/admin/p/counter-screen', { h: 1200 }], ['plugins/counter-screen-screen', R, '/admin/p/counter-screen/screen', { phone: 1, h: 1100 }],
	['plugins/audits', S, '/admin/p/audits', { phone: 1, h: 1300 }], ['plugins/audits-run', S, '/admin/p/audits/run?id=1', { phone: 1, h: 1500 }], ['plugins/audits-regular', S, '/admin/p/audits/regular', { h: 1100 }],
	['plugins/picture-search', S, '/admin/p/picture-search', { phone: 1, h: 1000 }],
	['plugins/tags', S, '/admin/p/tags', { phone: 1, h: 1300 }], ['plugins/tags-add', S, '/admin/p/tags/add?kit=1', { phone: 1, h: 1100 }], ['plugins/tags-read', S, '/admin/p/tags/read', { phone: 1, h: 1300, prep: latestRead }],
	['plugins/tags-live', S, '/admin/p/tags/read?way=look&kit=1', { phone: 1, h: 1000, prep: reading }],
	['plugins/label-stocks', S, '/admin/p/label-stocks', { h: 1700 }], ['plugins/label-stocks-roll', S, '/admin/p/label-stocks/edit?id=2', { h: 1700 }], ['plugins/label-stocks-edit', S, '/admin/p/label-stocks/edit?id=1', { h: 1700 }],
	['plugins/incidents', S, '/admin/p/incidents', { phone: 1, h: 1400 }], ['plugins/incidents-one', S, '/admin/p/incidents/incident?id=1', { phone: 1, h: 1800 }], ['plugins/incidents-owed', S, '/admin/p/incidents/owed', { h: 1000 }], ['plugins/incidents-board', S, '/admin/p/incidents/board'],
	['plugins/maintenance', S, '/admin/p/maintenance', { phone: 1, h: 1300 }], ['plugins/maintenance-service', S, '/admin/p/maintenance/service', { h: 1500 }],
	// Business
	['plugins/pricing', R, '/admin/p/pricing', { phone: 1, h: 1300 }], ['plugins/pricing-invoice', R, '/admin/p/pricing/invoice?id=1', { phone: 1, h: 2000 }], ['plugins/pricing-quotes', R, '/admin/p/pricing/quotes'], ['plugins/pricing-quote', R, '/admin/p/pricing/quote?id=1', { h: 1900 }], ['plugins/pricing-price-lists', R, '/admin/p/pricing/price-lists', { h: 1300 }], ['plugins/pricing-price-list', R, '/admin/p/pricing/price-lists?id=1', { h: 1500 }], ['plugins/pricing-methods', R, '/admin/p/pricing/methods', { h: 1300 }], ['plugins/pricing-cash', R, '/admin/p/pricing/cash', { h: 1300 }], ['plugins/pricing-numbering', R, '/admin/p/pricing/numbering', { h: 1500 }], ['plugins/pricing-parts', R, '/admin/p/pricing/parts?booking=4', { h: 1500 }], ['plugins/pricing-contract', R, '/admin/p/pricing/contract?booking=4', { h: 1300 }],
	['plugins/pricing-invoice-customer', R, '/admin/p/pricing/invoice?id=1', { phone: 1, h: 1500, own: 1, prep: async (p) => { const l = await p.locator('a[href*="/pub/pricing/invoice/"], input[value*="/pub/pricing/invoice/"]').first().evaluate((e) => e.href ?? e.value); await p.context().clearCookies(); await p.goto(new URL(l).pathname); } }],
	['plugins/crm', R, '/admin/p/crm', { phone: 1, h: 1300 }], ['plugins/crm-company', R, '/admin/p/crm/company?id=1', { phone: 1, h: 1900 }], ['plugins/crm-deals', R, '/admin/p/crm/deals?view=board', { phone: 1, h: 1300 }], ['plugins/crm-deals-list', R, '/admin/p/crm/deals?view=list', { phone: 1, h: 1100 }], ['plugins/crm-contact', R, '/admin/p/crm/contact?id=1', { h: 1500 }], ['plugins/crm-import', R, '/admin/p/crm/import', { h: 1300 }],
	['plugins/packages', R, '/admin/p/packages', { phone: 1, h: 1300 }], ['plugins/packages-one', R, '/admin/p/packages/package?id=2', { phone: 1, h: 1900 }], ['plugins/packages-booking', R, '/admin/bookings/new', { h: 1500, prep: opened }], ['plugins/packages-shop', R, '/packages', { phone: 1, h: 1500, guest: 1 }], ['plugins/packages-cart', R, '/packages', { phone: 1, h: 1300, guest: 1, prep: packed }],
	['plugins/projects', R, '/admin/p/projects', { phone: 1, h: 1300 }], ['plugins/projects-one', R, '/admin/p/projects/project?id=1', { phone: 1, h: 1900 }], ['plugins/projects-job', R, '/admin/p/projects/job?booking=1', { h: 1900 }], ['plugins/projects-runs', R, '/admin/p/projects/runs'], ['plugins/projects-services', R, '/admin/p/projects/services', { h: 1300 }],
	['plugins/supply', R, '/admin/p/supply', { h: 1400 }], ['plugins/supply-subrental', R, '/admin/p/supply/subrental?id=1', { h: 1500 }], ['plugins/supply-suppliers', R, '/admin/p/supply/suppliers', { h: 1300 }], ['plugins/supply-supplier', R, '/admin/p/supply/supplier?id=1', { h: 1300 }], ['plugins/supply-orders', R, '/admin/p/supply/orders', { h: 1200 }], ['plugins/supply-order', R, '/admin/p/supply/order?id=1', { h: 1500 }], ['plugins/supply-bills', R, '/admin/p/supply/bills?show=all', { phone: 1, h: 1000 }], ['plugins/supply-consignments', R, '/admin/p/supply/consignments', { h: 1500 }],
	['plugins/crew', R, '/admin/p/crew', { phone: 1, h: 1000 }], ['plugins/crew-people', R, '/admin/p/crew/people', { h: 1000 }], ['plugins/crew-booking', R, '/admin/p/crew', { phone: 1, h: 1300, prep: first('main a[href*="/admin/p/crew/booking?id="]') }], ['plugins/crew-place', R, '/admin/p/crew', { phone: 1, h: 1300, prep: first('main a[href*="/admin/p/crew/place?id="]') }],
	['plugins/insurance', R, '/admin/p/insurance', { h: 1500 }],
	['plugins/storefront', R, '/admin/p/storefront', { h: 1900 }], ['plugins/storefront-tick', R, '/admin/models/30', { h: 9000, clip: 'fieldset:has([name=f_storefront__online])', prep: (p) => p.locator('form[action="?/save"] .btn').last().evaluate((b) => { b.style.visibility = 'hidden'; }) }], ['plugins/storefront-shop', R, '/gear', { phone: 1, h: 1700, guest: 1 }], ['plugins/storefront-product', R, '/gear/m6-camcorder', { phone: 1, h: 1500, guest: 1 }], ['plugins/storefront-about', R, '/about', { guest: 1 }], ['plugins/storefront-locations', R, '/locations', { guest: 1 }],
	['plugins/portal', R, '/admin/p/portal', { h: 1300 }],
	// Work and time
	['plugins/morning-list', S, '/admin/p/morning-list', { phone: 1, h: 1300 }], ['plugins/shift-notes', S, '/admin/p/shift-notes', { phone: 1, h: 1300 }], ['plugins/long-loans', S, '/admin/p/long-loans', { phone: 1, h: 1300 }],
	['plugins/group-email', S, '/admin/p/group-email/message?id=1', { phone: 1, h: 1300 }], ['plugins/group-email-write', S, '/admin/p/group-email', { h: 1100 }],
	['plugins/tasks', R, '/admin/p/tasks?show=all', { phone: 1, h: 1300 }], ['plugins/tasks-add', R, '/admin/p/tasks/add', { h: 1300 }], ['plugins/keywords', R, '/admin/p/keywords', { phone: 1, h: 1300 }], ['plugins/keywords-word', R, '/admin/p/keywords/word?id=1', { h: 1100 }],
	['plugins/vehicles', R, '/admin/p/vehicles', { phone: 1, h: 1300 }], ['plugins/vehicles-one', R, '/admin/p/vehicles/vehicle?id=1', { h: 1700 }], ['plugins/vehicles-papers', R, '/admin/p/vehicles/papers', { h: 1100 }],
	['plugins/profit', R, '/admin/p/profit', { phone: 1, h: 1300 }], ['plugins/profit-booking', R, '/admin/p/profit/booking?id=1', { phone: 1, h: 1700 }], ['plugins/profit-costs', R, '/admin/p/profit/costs', { h: 1300 }],
	['plugins/booking-time', R, '/admin/p/booking-time', { phone: 1, h: 1300 }], ['plugins/booking-time-booking', R, '/admin/p/booking-time/booking?id=2', { phone: 1, h: 1500 }], ['plugins/booking-time-costs', R, '/admin/p/booking-time/costs', { h: 1200 }],
	['plugins/mailbox', R, '/admin/p/mailbox', { phone: 1, h: 1100 }], ['plugins/mailbox-read', R, '/admin/p/mailbox', { h: 1300, prep: first('main a[href*="/mailbox/read?"]') }],
	['plugins/workflows', R, '/admin/p/workflows', { phone: 1, h: 1300 }], ['plugins/workflows-templates', R, '/admin/p/workflows/templates', { h: 1500 }], ['plugins/workflows-new', R, '/admin/p/workflows/new', { h: 1300 }], ['plugins/workflows-edit', R, '/admin/p/workflows/edit?id=1', { phone: 1, h: 1700 }],
	// Connections
	['plugins/webhooks', R, '/admin/p/webhooks', { h: 1500 }], ['plugins/slack', R, '/admin/p/slack', { h: 1300 }], ['plugins/teams', S, '/admin/p/teams', { h: 1300 }], ['plugins/api', R, '/admin/p/api', { h: 1700 }], ['plugins/api-websites', R, '/admin/p/api/websites', { h: 1200 }], ['plugins/api-phones', R, '/admin/p/api/connect', { phone: 1, h: 1000 }], ['plugins/google', R, '/admin/p/google', { h: 1300 }], ['plugins/microsoft', R, '/admin/p/microsoft', { h: 1300 }]
];
/** Which sample program shows each plugin's own settings page. */
export const HOME = { rental: 'assistant api calendar crew counter-screen crm emailit google insurance booking-time keywords kiosks mailbox profit tasks vehicles workflows microsoft packages paypal portal postmark pricing projects slack staffing storefront stripe supply terms webhooks'.split(' ') };
export const settingsShots = (plugins) => plugins.filter((p) => p.settings.length).map((p) => [`plugin-settings/${p.id}`, HOME.rental.includes(p.id) ? R : S, `/admin/settings/plugins/${p.id}`, { h: 2000 }]);
