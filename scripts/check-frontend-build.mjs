// React build manifesti va HTMLdan bundle/chunk/CSS resurslargacha havolalarni tekshiradi.
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export function checkFrontendBuild(root, report) {
  const folder = resolve(root, 'public/app');
  const manifestPath = resolve(folder, '.vite/manifest.json');
  if (!existsSync(manifestPath)) {
    report(manifestPath, 'React build yoq; avval npm run build bajaring');
    return;
  }
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  if (manifest['frontend/main.jsx']?.file !== 'main.js')
    report(manifestPath, 'barqaror main.js kirishi topilmadi');
  const stylesPath = resolve(folder, 'styles.css');
  if (!existsSync(stylesPath) || /@import\s/i.test(readFileSync(stylesPath, 'utf8')))
    report(stylesPath, "yagona yig'ilgan CSS topilmadi yoki ichida @import qoldi");
  for (const item of Object.values(manifest)) {
    for (const resource of [item.file, ...(item.css || []), ...(item.assets || [])]) {
      if (!resource || !existsSync(resolve(folder, resource)))
        report(manifestPath, `build resursi topilmadi: ${resource}`);
    }
    for (const key of [...(item.imports || []), ...(item.dynamicImports || [])]) {
      if (!manifest[key]) report(manifestPath, `chunk manifestda yoq: ${key}`);
    }
  }
}
