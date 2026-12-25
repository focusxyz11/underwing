// Run a file that imports the lab's own source: its data files are JSON, so it is bundled first.
import { build } from 'esbuild';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
export async function load(file) {
  const dir = mkdtempSync(join(tmpdir(), 'same-trick-')),
    out = join(dir, 'm.mjs');
  await build({ entryPoints: [resolve(file)], bundle: true, platform: 'node', format: 'esm', outfile: out, logLevel: 'error' });
  const m = await import(pathToFileURL(out));
  rmSync(dir, { recursive: true });
  return m;
}
