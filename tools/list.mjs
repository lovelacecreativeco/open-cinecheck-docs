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
	await page.goto(`/bookings/new?pickup=${d(24)}T10:00&return=${d(26)}T15:00`);
	const t = page.locator('details.inside > summary'); await t.nth(1).click();
};
/** A cart with a package, opened, and a thing beside it. */
const packed = async (page) => {
	const d = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
	for (const [name, i] of [['Two-camera package', 0], ['Gimbal stabilizer', 1]]) {
		await page.goto(`/pub/storefront/shop?from=${d(24)}&to=${d(26)}`);
		await page.locator('li.product', { hasText: name }).getByRole('button').first().click(); await page.waitForURL(/cart/);
	}
	await page.goto('/pub/storefront/cart'); await page.locator('li.line summary').first().click();
};
const firstLock = (sel) => async (page) => { await first(sel)(page); await lock(page); };
const L = { own: 1, prep: lock };
export const LIST = [
	// First run and signing in
	['core/setup', 'fresh', '/setup', { phone: 1, guest: 1, h: 1500 }],
	['core/signin', R, '/signin', { phone: 1, guest: 1 }],
	// The counter
	['core/today', R, '/', { phone: 1 }], ['core/today-school', S, '/', { phone: 1 }],
	['core/scan', R, '/scan', { phone: 1 }], ['core/who', R, '/who', { phone: 1 }], ['core/who-school', S, '/who'],
	['core/bookings', R, '/bookings', { phone: 1 }], ['core/bookings-all', R, '/bookings?show=all'],
	['core/booking-out', R, '/bookings/1', { phone: 1, h: 1700 }], ['core/booking-reserved', R, '/bookings/5', { phone: 1, h: 1500 }], ['core/booking-school', S, '/bookings/1', { h: 1500 }],
	['core/booking-new', R, '/bookings/new', { phone: 1, h: 1500 }], ['core/booking-new-school', S, '/bookings/new', { h: 1500 }],
	['core/problem', R, '/bookings/1', { prep: first('main a.trouble') }], ['core/kiosk', S, '/p/lab-checkin/kiosk?lab=1', { phone: 1, own: 1, prep: async (p) => { await lock(p); await p.goto('/kiosk'); } }],
	['core/paper', R, '/paper', { phone: 1, h: 1500 }], ['core/scan-earlier', R, '/scan', { phone: 1, prep: async (p) => { const d = new Date(Date.now() - 3 * 3600e3); await p.goto(`${new URL(p.url()).origin}/scan?came=${new Date(d - d.getTimezoneOffset() * 60e3).toISOString().slice(0, 16)}&why=app_down`); } }],
	['core/person-merge', R, '/borrowers/2/merge?with=3'], ['settings/status', R, '/settings/status', { phone: 1 }], ['settings/activity', R, '/settings/activity?kind=scans', { phone: 1 }],
	// People
	['core/people-list', R, '/borrowers', { phone: 1 }], ['core/person', R, '/borrowers/1', { phone: 1, h: 1600 }], ['core/person-school', S, '/borrowers/1', { h: 1600 }], ['core/person-new', R, '/borrowers/new', { phone: 1 }],
	// Catalog
	['core/models', R, '/models', { phone: 1 }], ['core/model', R, '/models', { phone: 1, h: 1700, prep: async (p) => { await p.getByRole('link', { name: 'Camcorder', exact: true }).first().click(); await p.waitForURL(/\/models\/\d+/); } }],
	['core/items', R, '/items', { phone: 1 }], ['core/items-out', R, '/items?status=out'], ['core/items-find', R, '/items?q=camc'],
	['core/item', R, '/items?status=out', { phone: 1, h: 1500, prep: async (p) => { await p.locator('main td.name a').first().click(); await p.waitForURL(/\/items\/\d+/); } }],
	['core/item-edit', R, '/items/1', { h: 1500, prep: first('main a.part-edit') }],
	['core/kits', S, '/kits', { phone: 1 }], ['core/kit', S, '/kits/1', { phone: 1, h: 1500 }], ['core/kit-models', S, '/kits/models', { phone: 1 }], ['core/kit-model', S, '/kits/models/1', { h: 1500 }],
	['core/labels', S, '/labels', { phone: 1 }], ['core/labels-design', S, '/labels/design', { h: 1500 }],
	['core/sheets', S, '/sheets', { phone: 1 }], ['core/sheets-items', S, '/sheets?sheet=items', { h: 1500 }], ['core/sheets-people', S, '/sheets?sheet=borrowers', { h: 1500 }],
	// Settings
	...['', 'general', 'colors', 'documents', 'email', 'fields', 'locations', 'people', 'roles', 'rules', 'backups', 'guide', 'plugins'].map((k) => [`settings/${k || 'home'}`, S, `/settings${k ? '/' + k : ''}`, { phone: 1, h: k === 'plugins' ? 1300 : 1700 }]),
	['settings/plugins-rental', R, '/settings/plugins?for=rental', { h: 1300 }],
	// Plugins: checkout
	['plugins/quick-checkout', S, '/p/quick-checkout', { phone: 1 }], ['plugins/walk-in', S, '/p/walk-in', { phone: 1 }],
	['plugins/hours', S, '/p/hours', { phone: 1, h: 1500 }], ['plugins/reminders', S, '/p/reminders', { h: 1700 }],
	['plugins/holds', S, '/p/holds', { phone: 1, h: 1500 }], ['plugins/certifications', S, '/p/certifications', { phone: 1, h: 1500 }], ['plugins/certifications-one', S, '/p/certifications/cert?id=1', { h: 1500 }], ['plugins/certifications-person', S, '/p/certifications/borrower?borrower=1', { h: 1300 }],
	['plugins/calendar', R, '/p/calendar', { phone: 1, h: 1500 }], ['plugins/calendar-feeds', R, '/p/calendar/feeds'],
	['plugins/waitlist', S, '/p/waitlist', { phone: 1, h: 1300 }],
	['plugins/handoff', S, '/p/handoff', {}], ['plugins/handoff-new', S, '/p/handoff/new?booking=1', { phone: 1 }],
	['plugins/semesters', S, '/p/semesters', { h: 1500 }], ['plugins/semesters-term', S, '/p/semesters/term?id=1', { h: 1700 }],
	['plugins/assistant-inbox', R, '/p/assistant/inbox'],
	// Kiosks
	['plugins/kiosks', R, '/p/kiosks', { h: 1300 }], ['plugins/kiosks-setup', R, '/p/kiosks', { h: 1700, prep: first('main a[href*="/p/kiosks/setup?k="]') }], ['plugins/kiosks-open', R, '/p/kiosks', { phone: 1, own: 1, prep: firstLock('main a[href*="/p/kiosks/open?k="]') }], ['plugins/kiosks-status', R, '/p/kiosks/status', { phone: 1, ...L }], ['plugins/kiosks-rent', R, '/p/storefront/kiosk', { phone: 1, h: 1500, ...L }],
	// Agreements
	['plugins/checkout-agreement', S, '/p/checkout-agreement', { h: 1400 }], ['plugins/checkout-agreement-sign', S, '/p/checkout-agreement/sign?booking=1', { phone: 1, h: 1700, ...L }],
	['plugins/user-agreement', S, '/p/user-agreement', { h: 1400 }], ['plugins/user-agreement-sign', S, '/p/user-agreement', { phone: 1, h: 1700, own: 1, prep: firstLock('main a[href*="/p/user-agreement/sign?"]') }], ['plugins/user-agreement-kiosk', S, '/p/user-agreement/kiosk', { ...L, phone: 1 }],
	['plugins/terms', R, '/p/terms', { h: 1500 }], ['plugins/terms-edit', R, '/p/terms?edit=1', { h: 1700 }],
	// People and spaces
	['plugins/productions', S, '/p/productions', { phone: 1, h: 1500 }], ['plugins/productions-draft', S, '/p/productions/draft?id=1', { h: 1700 }], ['plugins/productions-form', S, '/p/productions/form', { h: 1700 }],
	['plugins/rooms', S, '/p/rooms', { phone: 1, h: 1500 }], ['plugins/rooms-manage', S, '/p/rooms/manage'],
	['plugins/lab-checkin', S, '/p/lab-checkin', { phone: 1 }], ['plugins/lab-checkin-manage', S, '/p/lab-checkin/manage?lab=1', { h: 1700 }], ['plugins/lab-checkin-kiosk', S, '/p/lab-checkin/kiosk?lab=1', { phone: 1, h: 1300, ...L }],
	['plugins/rosters', S, '/p/rosters', { phone: 1, h: 1600 }], ['plugins/rosters-class', S, '/p/rosters', { h: 1300, prep: first('main a[href*="/p/rosters?class="], main a[href*="/p/rosters/class?"]') }],
	['plugins/time-tracking', S, '/p/time-tracking', { phone: 1 }], ['plugins/time-tracking-hours', S, '/p/time-tracking/hours', { h: 1300 }],
	['plugins/staffing', R, '/p/staffing'], ['plugins/staffing-availability', R, '/p/staffing/availability', { phone: 1, h: 1500 }], ['plugins/staffing-busy', R, '/p/staffing/busy', { phone: 1, h: 1500 }], ['plugins/staffing-schedule', R, '/p/staffing/schedule', { phone: 1, h: 1700 }],
	['plugins/student-workers', S, '/p/student-workers', { h: 1300 }], ['plugins/student-workers-hours', S, '/p/student-workers/hours', { h: 1300 }],
	// Reports and gear care
	['plugins/dashboards', S, '/p/dashboards', { phone: 1, h: 1800 }], ['plugins/dashboards-reports', S, '/p/dashboards/reports', { h: 1500 }], ['plugins/dashboards-default', S, '/p/dashboards/default', { h: 1500 }],
	['plugins/notify', S, '/p/notify', { phone: 1 }], ['plugins/notify-choices', S, '/p/notify/choices', { h: 1300 }],
	['plugins/counter-screen', R, '/p/counter-screen', { h: 1200 }], ['plugins/counter-screen-screen', R, '/p/counter-screen/screen', { phone: 1 }],
	['plugins/audits', S, '/p/audits', { phone: 1, h: 1300 }], ['plugins/audits-run', S, '/p/audits/run?id=1', { phone: 1, h: 1500 }], ['plugins/audits-queue', S, '/p/audits/queue'],
	['plugins/label-stocks', S, '/p/label-stocks', { h: 1700 }], ['plugins/label-stocks-edit', S, '/p/label-stocks/edit?id=1', { h: 1700 }],
	['plugins/incidents', S, '/p/incidents', { phone: 1, h: 1400 }], ['plugins/incidents-one', S, '/p/incidents/incident?id=1', { phone: 1, h: 1800 }], ['plugins/incidents-board', S, '/p/incidents/board'],
	['plugins/maintenance', S, '/p/maintenance', { phone: 1, h: 1300 }], ['plugins/maintenance-service', S, '/p/maintenance/service', { h: 1500 }],
	// Business
	['plugins/pricing', R, '/p/pricing', { phone: 1, h: 1300 }], ['plugins/pricing-invoice', R, '/p/pricing/invoice?id=1', { phone: 1, h: 2000 }], ['plugins/pricing-quotes', R, '/p/pricing/quotes'], ['plugins/pricing-quote', R, '/p/pricing/quote?id=1', { h: 1900 }], ['plugins/pricing-price-lists', R, '/p/pricing/price-lists', { h: 1300 }], ['plugins/pricing-price-list', R, '/p/pricing/price-lists?id=1', { h: 1500 }], ['plugins/pricing-methods', R, '/p/pricing/methods', { h: 1300 }], ['plugins/pricing-cash', R, '/p/pricing/cash', { h: 1300 }], ['plugins/pricing-numbering', R, '/p/pricing/numbering', { h: 1500 }], ['plugins/pricing-parts', R, '/p/pricing/parts?booking=4', { h: 1500 }], ['plugins/pricing-contract', R, '/p/pricing/contract?booking=4', { h: 1300 }],
	['plugins/pricing-invoice-customer', R, '/p/pricing/invoice?id=1', { phone: 1, h: 1500, own: 1, prep: async (p) => { const l = await p.locator('a[href*="/pub/pricing/invoice/"], input[value*="/pub/pricing/invoice/"]').first().evaluate((e) => e.href ?? e.value); await p.context().clearCookies(); await p.goto(new URL(l).pathname); } }],
	['plugins/crm', R, '/p/crm', { phone: 1, h: 1300 }], ['plugins/crm-company', R, '/p/crm/company?id=1', { phone: 1, h: 1900 }], ['plugins/crm-contact', R, '/p/crm/contact?id=1', { h: 1500 }], ['plugins/crm-import', R, '/p/crm/import', { h: 1300 }],
	['plugins/packages', R, '/p/packages', { phone: 1, h: 1300 }], ['plugins/packages-one', R, '/p/packages/package?id=2', { phone: 1, h: 1900 }], ['plugins/packages-booking', R, '/bookings/new', { h: 1500, prep: opened }], ['plugins/packages-shop', R, '/pub/storefront/shop', { phone: 1, h: 1500, guest: 1 }], ['plugins/packages-cart', R, '/pub/storefront/shop', { phone: 1, h: 1300, guest: 1, prep: packed }],
	['plugins/projects', R, '/p/projects', { phone: 1, h: 1300 }], ['plugins/projects-one', R, '/p/projects/project?id=1', { phone: 1, h: 1900 }], ['plugins/projects-job', R, '/p/projects/job?booking=1', { h: 1900 }], ['plugins/projects-runs', R, '/p/projects/runs'], ['plugins/projects-services', R, '/p/projects/services', { h: 1300 }],
	['plugins/supply', R, '/p/supply', { h: 1400 }], ['plugins/supply-subrental', R, '/p/supply/subrental?id=1', { h: 1500 }], ['plugins/supply-suppliers', R, '/p/supply/suppliers', { h: 1300 }], ['plugins/supply-supplier', R, '/p/supply/supplier?id=1', { h: 1300 }], ['plugins/supply-orders', R, '/p/supply/orders', { h: 1200 }], ['plugins/supply-order', R, '/p/supply/order?id=1', { h: 1500 }], ['plugins/supply-consignments', R, '/p/supply/consignments', { h: 1500 }],
	['plugins/insurance', R, '/p/insurance', { h: 1500 }],
	['plugins/storefront', R, '/p/storefront', { h: 1900 }], ['plugins/storefront-shop', R, '/pub/storefront/shop', { phone: 1, h: 1700, guest: 1 }], ['plugins/storefront-product', R, '/pub/storefront/shop/gear/m6-camcorder', { phone: 1, h: 1500, guest: 1 }], ['plugins/storefront-about', R, '/pub/storefront/shop/about', { guest: 1 }], ['plugins/storefront-locations', R, '/pub/storefront/shop/locations', { guest: 1 }],
	['plugins/portal', R, '/p/portal', { h: 1300 }],
	// Connections
	['plugins/webhooks', R, '/p/webhooks', { h: 1500 }], ['plugins/slack', R, '/p/slack', { h: 1300 }], ['plugins/teams', S, '/p/teams', { h: 1300 }], ['plugins/api', R, '/p/api', { h: 1700 }], ['plugins/google', R, '/p/google', { h: 1300 }], ['plugins/microsoft', R, '/p/microsoft', { h: 1300 }]
];
/** Which sample program shows each plugin's own settings page. */
export const HOME = { rental: 'assistant api calendar counter-screen crm emailit google insurance kiosks microsoft packages paypal portal postmark pricing projects slack staffing storefront stripe supply terms webhooks'.split(' ') };
export const settingsShots = (plugins) => plugins.map((p) => [`plugin-settings/${p.id}`, HOME.rental.includes(p.id) ? R : S, `/settings/plugins/${p.id}`, { h: 2000 }]);
