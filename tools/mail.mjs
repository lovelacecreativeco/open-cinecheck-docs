// A pretend mail server for the sample programs: it takes every email and sends none. GET / on the second port lists them.
//   node tools/mail.mjs [port for SMTP] [port to read them]
import { createServer as tcp } from 'node:net';
import { createServer } from 'node:http';
const [port = '6205', read = '6206'] = process.argv.slice(2), got = [];
tcp((c) => {
	let body = '', data = false;
	c.write('220 pretend\r\n'); c.on('error', () => {});
	c.on('data', (b) => {
		const s = b.toString('utf8');
		if (data) { body += s; if (/\r\n\.\r\n$/.test(body)) { got.push(body); body = ''; data = false; c.write('250 kept\r\n'); } return; }
		for (const l of s.split('\r\n').filter(Boolean)) if (/^DATA/i.test(l)) { data = true; c.write('354 go\r\n'); } else if (/^QUIT/i.test(l)) { c.write('221 bye\r\n'); c.end(); } else c.write('250 ok\r\n');
	});
}).listen(+port, '127.0.0.1');
createServer((q, r) => { r.setHeader('content-type', 'application/json'); r.end(JSON.stringify(got)); }).listen(+read, '127.0.0.1');
console.log(`Mail on ${port}, to read on ${read}`);
