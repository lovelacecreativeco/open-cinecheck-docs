// The letters in the rental house's mailbox, kept to hand while pictures are taken: without it the Mailboxes page says its
// mail server doesn't answer. The sample program was connected to a pretend server that has stopped since (the app's
// scripts/gallery-shots.mjs); this one stands in on the same two ports, with the same letters.
//   node tools/letters.mjs <the app's folder> <the rental house's database file>
import { createServer, connect } from 'node:net';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
const [app, file] = process.argv.slice(2);
const { PretendMail, mail } = await import(pathToFileURL(join(app, 'tests/pretend-mail.ts')));
const db = new DatabaseSync(file, { readOnly: true });
const box = db.prepare('select address, imap, smtp from p_mailbox_boxes order by id limit 1').get();
const letters = db.prepare('select uid, from_name, from_email, subject, at, first_words, message_id from p_mailbox_mail order by uid').all();
db.close();
const post = new PretendMail();
await post.start();
const me = post.add(box.address, 'made-up');
for (const l of letters) { const at = new Date(l.at); post.put(me, 'INBOX', mail({ from: `${l.from_name} <${l.from_email}>`, to: box.address, subject: l.subject, text: l.first_words, at, id: String(l.message_id).replace(/^<|>$/g, '') }), { at }); }
for (const [was, now] of [[box.imap, post.imapPort], [box.smtp, post.smtpPort]]) createServer((c) => { const d = connect(now, '127.0.0.1'); c.pipe(d).pipe(c); c.on('error', () => d.destroy()); d.on('error', () => c.destroy()); }).listen(JSON.parse(was).port, '127.0.0.1');
console.log(`${letters.length} letters for ${box.address}`);
