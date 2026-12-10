import { cpSync, copyFileSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { build } from 'vite';

const root = resolve(import.meta.dirname, '..');
const outDir = resolve(root, 'dist-ios');

rmSync(outDir, { recursive: true, force: true });

await build({
  root,
  publicDir: false,
  build: {
    outDir,
    emptyOutDir: true,
  },
});

const imagesSrc = resolve(root, 'public', 'images');
if (existsSync(imagesSrc)) {
  mkdirSync(resolve(outDir, 'images'), { recursive: true });
  cpSync(imagesSrc, resolve(outDir, 'images'), { recursive: true });
}

const faviconSrc = resolve(root, 'public', 'favicon.svg');
if (existsSync(faviconSrc)) {
  copyFileSync(faviconSrc, resolve(outDir, 'favicon.svg'));
}

console.log('Built iOS web bundle in dist-ios (excluding 2.1 GB public/audio).');
