// One page and its pictures, in dist/. Nothing else is needed to host it.
import { build } from 'esbuild';
import { cpSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
const one = async (f, o = {}) =>
  (
    await build({
      entryPoints: [f],
      bundle: true,
      minify: true,
      write: false,
      logLevel: 'error',
      external: ['*.webp', '*.woff2'],
      loader: { '.svg': 'text', '.md': 'text' },
      define: { REPO: JSON.stringify('https://github.com/' + JSON.parse(readFileSync('package.json')).repository.replace('github:', '')) },
      ...o,
    })
  ).outputFiles[0].text;
const js = (await one('src/app.js', { format: 'iife' })).replaceAll('</script', '<\\/script'),
  css = await one('src/page.css');
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
cpSync('assets', 'dist', { recursive: true });
cpSync('licenses', 'dist', { recursive: true });
writeFileSync(
  'dist/index.html',
  readFileSync('src/page.html', 'utf8')
    .replace('/*ICON*/', () => 'data:image/svg+xml,' + encodeURIComponent(readFileSync('src/icon.svg', 'utf8').trim()))
    .replace('/*CSS*/', () => css.trim())
    .replace('/*JS*/', () => js),
);
writeFileSync('dist/.nojekyll', '');
console.log('dist/index.html', (statSync('dist/index.html').size / 1e6).toFixed(2), 'MB');
