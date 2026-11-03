/**
 * Static file server for tools/harness.html (browser-level checks).
 * Usage: node tools/serve-harness.mjs [port]
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const port = Number(process.argv[2] || 8788);

const types = {
	'.html': 'text/html; charset=utf-8',
	'.js': 'text/javascript; charset=utf-8',
	'.mjs': 'text/javascript; charset=utf-8',
	'.css': 'text/css; charset=utf-8',
	'.json': 'application/json; charset=utf-8',
};

const server = http.createServer((request, response) => {
	const url = new URL(request.url, 'http://localhost');
	// Serve the harness under a thread-like path so the script realises this is
	// a SimpCity thread page.
	const requested = url.pathname.startsWith('/threads/') ? '/tools/harness.html' : url.pathname;
	const filePath = path.join(ROOT, decodeURIComponent(requested));
	if (!filePath.startsWith(ROOT)) {
		response.writeHead(403).end('forbidden');
		return;
	}
	fs.readFile(filePath, (error, data) => {
		if (error) {
			response.writeHead(404, { 'content-type': 'text/plain' }).end('not found');
			return;
		}
		response.writeHead(200, { 'content-type': types[path.extname(filePath)] || 'application/octet-stream' });
		response.end(data);
	});
});

server.listen(port, '127.0.0.1', () => {
	console.log(`harness listening on http://127.0.0.1:${port}/tools/harness.html?build=modular`);
});
