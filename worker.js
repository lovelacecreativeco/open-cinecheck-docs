// Runs only for addresses outside /docs (wrangler.jsonc). Sends the reader to the docs: for now, because the main page will
// answer there, so a browser mustn't remember it.
export default {
	fetch(request) {
		const at = new URL(request.url);
		if (at.hostname === 'docs.opencinecheck.com') at.hostname = 'opencinecheck.com';
		at.pathname = '/docs/';
		at.search = '';
		return Response.redirect(at.href, 302);
	},
};
