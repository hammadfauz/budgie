import { readFile } from 'node:fs/promises';
import { access } from 'node:fs/promises';
import { resolve } from 'node:path';

const distPath = resolve('dist');
const manifestPath = resolve(distPath, 'manifest.webmanifest');
const serviceWorkerPath = resolve(distPath, 'sw.js');

const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
const serviceWorker = await readFile(serviceWorkerPath, 'utf8');

const requiredManifestFields = {
  name: 'Budgie',
  short_name: 'Budgie',
  display: 'standalone',
  start_url: '/budgie/',
  scope: '/budgie/',
};

for (const [field, expected] of Object.entries(requiredManifestFields)) {
  if (manifest[field] !== expected) {
    throw new Error(`Manifest field ${field} must be ${JSON.stringify(expected)}`);
  }
}

if (!Array.isArray(manifest.icons) || manifest.icons.length < 2) {
  throw new Error('Manifest must include at least two icons');
}

for (const icon of manifest.icons) {
  await access(resolve(distPath, icon.src));
}

if (!serviceWorker.includes('precacheAndRoute')) {
  throw new Error('Service worker must precache the static shell');
}

if (!serviceWorker.includes('NavigationRoute')) {
  throw new Error('Service worker must provide offline navigation fallback');
}

if (/gmail|oauth|api\/|credentials/i.test(serviceWorker)) {
  throw new Error('Service worker must not contain Gmail credentials or API routes');
}

if ((serviceWorker.match(/registerRoute/g) ?? []).length > 1) {
  throw new Error('Service worker must not add arbitrary runtime caching routes');
}

console.log('PWA manifest and static service-worker checks passed');
