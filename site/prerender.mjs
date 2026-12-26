// Writes the rendered resume into index.html so it reads without JavaScript
// (search engines, link previews, printing).
import {readFileSync, writeFileSync} from 'node:fs';
import {render} from './.ssr/prerender.js';

const file = 'dist/index.html';
const html = readFileSync(file, 'utf8');
const out = html.replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`);
if (out === html) throw new Error('No empty #root found in dist/index.html');
writeFileSync(file, out);
