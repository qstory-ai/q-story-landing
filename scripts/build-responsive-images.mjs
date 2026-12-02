import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { mobileImages, mobileWidths } from './responsive-images.mjs';

// 원본은 보존하고 화면 크기에 맞는 전송용 파일을 만든다.
// npm run dev/build 전에 실행되며 public/ 아래 결과물은 Vite가 그대로 제공한다.
const assets = new URL('../public/assets/', import.meta.url);
const output = new URL('responsive/', assets);
const images = [
  { source: 'hero-tablet-v2.webp', name: 'hero-tablet-v2', widths: [480, 960, 1440, 1920] },
  { source: 'qstory-logo.png', name: 'qstory-logo', widths: [128, 256, 384] },
  ...mobileImages.map(name => ({ source: `mobile/${name}.webp`, name: `mobile-${name}`, widths: mobileWidths })),
];

await mkdir(output, { recursive: true });
for (const { source, name, widths } of images) {
  for (const width of widths) {
    const { size } = await sharp(fileURLToPath(new URL(source, assets)))
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 82, effort: 4 })
      .toFile(fileURLToPath(new URL(`${name}-${width}.webp`, output)));
    console.log(`${name}-${width}.webp: ${(size / 1024).toFixed(1)} KiB`);
  }
}
