import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { execFileSync } from 'node:child_process';
import { buildSync, transformSync } from 'esbuild';
import { parseHTML } from 'linkedom';
import Vdom from '../vendor/virtualdom.cjs';


function minify(file, loader) {
  return transformSync(readFileSync(file, 'utf8'), { loader, minify: true }).code.trim();
}

const css = minify('src/styles/global.css', 'css');
const script = minify('src/scripts/theme.js', 'js') + minify('src/scripts/controls.js', 'js');
rmSync('dist', { recursive: true, force: true });
cpSync('public', 'dist', { recursive: true });
mkdirSync('.build', { recursive: true });
cpSync('src/Curve.ml', '.build/Curve.ml');
const compiler = process.platform === 'win32' ? '../node_modules/.bin/bsc.cmd' : '../node_modules/.bin/bsc';
writeFileSync('.build/curve.cjs', execFileSync(compiler, ['Curve.ml'], { cwd: '.build' }));
buildSync({ entryPoints: ['src/pattern.js'], bundle: true, format: 'esm', minify: true, outfile: 'dist/pattern.js' });

const { pages, view } = await import('./view.js');
for (const page of pages) {
  const { document } = parseHTML('<!doctype html><html></html>');
  const html = Vdom.createElement(view(page, css, script), { document }).outerHTML;
  const file = 'dist' + page.path + (page.path.endsWith('/') ? 'index.html' : '');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, '<!doctype html>' + html);
}
