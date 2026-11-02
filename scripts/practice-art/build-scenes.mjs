/**
 * Build single core-lesson scenes (public/images/<key>.svg) from scripts/practice-art/scenes.mjs.
 *   node scripts/practice-art/build-scenes.mjs meeting cafe-debate …
 *   node scripts/practice-art/build-scenes.mjs --review <dir> meeting   also renders <dir>/scenes.png (2× each scene)
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { single } from './lib.mjs';
import scenes from './scenes.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
const args = process.argv.slice(2);
const reviewAt = args.indexOf('--review');
const reviewDir = reviewAt >= 0 ? args.splice(reviewAt, 2)[1] : null;
const keys = args.length ? args : Object.keys(scenes);
const files = [];
for (const key of keys) {
  if (!scenes[key]) throw new Error('Unknown scene ' + key);
  const out = join(root, 'public', 'images', `${key}.svg`);
  writeFileSync(out, single(scenes[key]));
  files.push(out);
  console.log(out);
}
if (reviewDir) {
  const { chromium } = await import('@playwright/test');
  mkdirSync(reviewDir, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1600, height: 600 * Math.ceil(files.length / 2) } });
  await page.setContent(`<body style="margin:0;display:grid;grid-template-columns:800px 800px">${files.map((f) => `<img src="data:image/svg+xml;base64,${readFileSync(f).toString('base64')}" width="800" height="600">`).join('')}</body>`);
  await page.waitForTimeout(300);
  await page.screenshot({ path: join(reviewDir, 'scenes.png'), fullPage: true });
  await browser.close();
}
