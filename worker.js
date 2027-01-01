// Runs only for addresses outside /docs (wrangler.jsonc). Sends somebody at docs.opencinecheck.com to the docs.
export default {
	fetch(request) {
		const at = new URL(request.url);
		if (at.hostname === 'docs.opencinecheck.com') at.hostname = 'opencinecheck.com';
		at.pathname = '/docs/';
		at.search = '';
		return Response.redirect(at.href, 301);
	},
};
