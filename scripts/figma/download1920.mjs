// 1920 시안 JSX 에 적힌 임시 에셋 URL 을 내려받아 public/assets/figma/<폴더>/ 에 넣는다.
// node scripts/figma/download1920.mjs  (URL 은 7일 뒤 만료되니 JSX 를 새로 받았을 때만 다시 돌린다)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { FOLDER_1920 } from './folders1920.mjs';

const root = path.resolve(import.meta.dirname, '../..');
const figDir = path.join(root, 'scripts/figma/fig1920');
for (const file of fs.readdirSync(figDir).filter((f) => f.endsWith('.jsx'))) {
  const src = fs.readFileSync(path.join(figDir, file), 'utf8');
  const prefix = src.match(/assetPathPrefix = "(https:\/\/www\.figma\.com\/api\/mcp\/asset\/([\w-]+))"/);
  if (!prefix) continue;
  const folder = FOLDER_1920[prefix[2]];
  if (!folder) throw new Error(`${file}: 폴더가 정해지지 않은 prefix ${prefix[2]}`);
  const dir = path.join(root, 'public/assets/figma', folder);
  fs.mkdirSync(dir, { recursive: true });
  for (const m of src.matchAll(/`\$\{assetPathPrefix\}\/([\w.]+)`/g)) {
    const out = path.join(dir, m[1]);
    if (fs.existsSync(out) || fs.existsSync(out.replace(/\.(png|jpe?g)$/i, '.webp'))) continue;
    execFileSync('curl', ['-sSL', '--fail', '-o', out, `${prefix[1]}/${m[1]}`]);
    console.log(folder, m[1]);
  }
}
