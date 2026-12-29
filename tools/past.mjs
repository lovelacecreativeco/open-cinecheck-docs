// Eight weeks of finished bookings, so that charts and reports have something to draw. Written straight into the sample
// program's own database file, because nobody can book in the past. Never run it on real records.
//   node tools/past.mjs <the sample's app.db>
import { DatabaseSync } from 'node:sqlite';
const file = process.argv[2];
if (!file || /cinecheck\.db$/.test(file)) { console.log('Name the database file of a sample program.'); process.exit(1); }
const db = new DatabaseSync(file, { timeout: 8000 });
// One that is late: due back yesterday, and still out.
if (!db.prepare("SELECT count(*) AS n FROM bookings b WHERE status = 'out' AND return_at IS NOT NULL AND return_at < ?").get(new Date().toISOString()).n) {
	const m = db.prepare("SELECT m.id, i.id AS item FROM models m JOIN items i ON i.model_id = m.id AND i.status = 'in_service' WHERE m.tracking <> 'bulk' AND m.name LIKE 'Reflector%' LIMIT 1").get(), who = db.prepare("SELECT id FROM borrowers WHERE name IN ('Leo Grant', 'Dana Kim') LIMIT 1").get();
	if (m && who) {
		const at = (h) => new Date(Date.now() - h * 36e5).toISOString();
		const id = db.prepare("INSERT INTO bookings (borrower_id, pickup_at, return_at, status, created_at) VALUES (?, ?, ?, 'out', ?)").run(who.id, at(74), at(19), at(98)).lastInsertRowid;
		const line = db.prepare('INSERT INTO booking_lines (booking_id, model_id, qty) VALUES (?, ?, 1)').run(id, m.id).lastInsertRowid;
		db.prepare('INSERT INTO assignments (booking_id, line_id, item_id, out_at) VALUES (?, ?, ?, ?)').run(id, line, m.item, at(74));
		console.log('One late booking added.');
	}
}
const had = db.prepare("SELECT count(*) AS n FROM bookings WHERE status = 'returned'").get().n;
if (had > 40) { console.log(`There are ${had} finished bookings already.`); process.exit(0); }
const models = db.prepare("SELECT m.id, min(i.id) AS item FROM models m JOIN items i ON i.model_id = m.id AND i.status = 'in_service' WHERE m.tracking <> 'bulk' GROUP BY m.id ORDER BY m.id").all();
const people = db.prepare('SELECT id FROM borrowers ORDER BY id').all();
const booking = db.prepare("INSERT INTO bookings (borrower_id, pickup_at, return_at, status, created_at) VALUES (?, ?, ?, 'returned', ?)");
const line = db.prepare('INSERT INTO booking_lines (booking_id, model_id, qty) VALUES (?, ?, 1)');
const move = db.prepare("INSERT INTO assignments (booking_id, line_id, item_id, out_at, in_at, in_how) VALUES (?, ?, ?, ?, ?, 'scan')");
let n = 0;
db.exec('BEGIN IMMEDIATE');
for (let ago = 57; ago > 2; ago--) {
	const day = new Date(Date.now() - ago * 864e5), w = day.getUTCDay();
	if (w === 0 || w === 6) continue;
	const out = day.toISOString(), back = new Date(+day + 864e5).toISOString(), made = new Date(+day - 2 * 864e5).toISOString();
	// Busier toward today, and never the same number each day.
	for (let i = 0; i < 1 + ((ago * 7) % 4) + (ago < 30 ? 1 : 0); i++, n++) {
		const m = models[(n * n) % Math.min(models.length, 9)];
		const id = booking.run(people[n % people.length].id, out, back, made).lastInsertRowid;
		move.run(id, line.run(id, m.id).lastInsertRowid, m.item, out, back);
	}
}
db.exec('COMMIT');
console.log(`${n} finished bookings added.`);
