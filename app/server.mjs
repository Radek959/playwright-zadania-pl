// A small static server without dependencies. It serves the same app twice: the correct version and
// the one with deliberate bugs. Pages learn the version from /version.js.
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname } from 'node:path';

const host = '127.0.0.1';
const versions = [
  { port: 3211, hasBug: true, label: 'Wersja z celowym błędem' },
  { port: 3210, hasBug: false, label: 'Wersja poprawna' },
];
const types = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
};

const versionScript = ({ hasBug, label }) => `export const hasBug = ${hasBug};
document.querySelector('[data-version]').textContent = '${label}';
`;

function answer(response, status, type, body) {
  response.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  response.end(body);
}

for (const version of versions) {
  const server = createServer(async (request, response) => {
    const path = request.url.split('?')[0];
    if (path === '/version.js') return answer(response, 200, types['.js'], versionScript(version));

    // Only simple names such as /orders or /orders.js, so nothing outside public/ can be read.
    const [, name, extension = '.html'] = /^\/([a-z]*)(\.[a-z]+)?$/.exec(path) ?? [];
    const file = `${name || 'index'}${extension}`;
    try {
      if (name === undefined || !types[extension]) throw new Error('Not found');
      const body = await readFile(new URL(`public/${file}`, import.meta.url));
      answer(response, 200, types[extname(file)], body);
    } catch {
      answer(response, 404, 'text/plain; charset=utf-8', 'Nie ma takiej strony');
    }
  });

  server.on('error', (error) => {
    console.error(
      error.code === 'EADDRINUSE'
        ? `Port ${version.port} jest zajęty. Zamknij program, który go używa, na przykład drugie okno z "npm run app".`
        : error.message,
    );
    process.exit(1);
  });
  server.listen(version.port, host, () =>
    console.log(`${version.label}: http://${host}:${version.port}`),
  );
}
