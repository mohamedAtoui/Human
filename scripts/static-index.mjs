import { writeFile } from 'node:fs/promises';
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
if (base && !/^\/[A-Za-z0-9_-]+$/.test(base)) throw new Error('Use a single repository base path');
await writeFile('out/index.html', `<!doctype html><html lang="en"><meta charset="utf-8"><title>Anatomia 3D</title><meta http-equiv="refresh" content="0;url=${base}/en/"><p><a href="${base}/en/">Open the English anatomy viewer</a> · <a href="${base}/fr/">Ouvrir la version française</a></p></html>\n`);
await writeFile('out/.nojekyll', '');
