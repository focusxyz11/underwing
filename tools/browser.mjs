// A browser that can draw without a graphics card, open on dist/.
import { chromium } from 'playwright';
import { serve } from './serve.mjs';
export async function browser(width = 1440, height = 900) {
  const s = await serve(0),
    at = `http://127.0.0.1:${s.address().port}/`,
    exe = process.env.CHROMIUM;
  const b = await chromium.launch({
    ...(exe ? { executablePath: exe } : {}),
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
  });
  const q = await b.newPage({ viewport: { width, height } }),
    errors = [];
  q.setDefaultTimeout(120000);
  q.on('pageerror', e => errors.push(String(e.stack || e).slice(0, 500)));
  q.on('console', m => /WebGL|shader/i.test(m.text()) && !/stall/.test(m.text()) && errors.push(m.text().slice(0, 200)));
  return { q, at, errors, close: async () => (await b.close(), s.close()) };
}
