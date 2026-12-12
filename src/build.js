import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { transformSync } from 'esbuild';
import { parseHTML } from 'linkedom';
import Vdom from '../vendor/virtualdom.cjs';
import { pages, view } from './view.js';

function minify(file, loader) {
  return transformSync(readFileSync(file, 'utf8'), { loader, minify: true }).code.trim();
}

const css = minify('src/styles/global.css', 'css');
const script = minify('src/scripts/theme.js', 'js');
rmSync('dist', { recursive: true, force: true });
cpSync('public', 'dist', { recursive: true });
for (const page of pages) {
  const { document } = parseHTML('<!doctype html><html></html>');
  const html = Vdom.createElement(view(page, css, script), { document }).outerHTML;
  const file = 'dist' + page.path + (page.path.endsWith('/') ? 'index.html' : '');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, '<!doctype html>' + html);
}
