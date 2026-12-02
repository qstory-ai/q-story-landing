// 모바일 화면(767px 이하)에 넣을 그림을 데스크톱 시안 무대에서 잘라 public/assets/mobile/*.webp로 저장한다.
// 시안의 태블릿 목업은 여러 겹(화면, 말풍선, 마스코트)이라 그림 한 장으로 굳혀 두는 편이 모바일에서 가볍다.
//
// 쓰는 법
//   1. npm run dev -- --port 5181 --strictPort
//   2. PW_DIR=<playwright-core가 설치된 폴더> node scripts/figma/mobile-shots.mjs [http://localhost:5181/]
//      playwright-core는 이 저장소 의존성에 넣지 않았다. 브라우저는 설치된 Edge(msedge)를 쓴다.
import { createRequire } from 'node:module';
import path from 'node:path';
import sharp from 'sharp';

const require = createRequire(path.join(process.env.PW_DIR ?? process.cwd(), 'noop.js'));
const { chromium } = require('playwright-core');
const url = process.argv[2] ?? 'http://localhost:5181/';
const out = path.resolve('public/assets/mobile');

// [파일 이름, 구역 선택자, 무대 좌표 x, y, 너비, 높이]. 좌표는 1440px 무대 기준이다.
const SHOTS = [
  ['hero', '#top .art', 720, 215, 710, 595],
  // 이용 방법은 세 상태(data-acc-state)마다 태블릿 화면이 달라서 상태별로 찍는다(7번째 칸이 상태 번호).
  ['how', '#how .art', 690, 380, 622, 370, 0],
  ['how-2', '#how .art', 690, 380, 622, 370, 1],
  ['how-3', '#how .art', 690, 380, 622, 370, 2],
  ['report', '.n-1332-2148', 685, 318, 690, 477],
];

const browser = await chromium.launch({ channel: 'msedge' });
// 폭 1800px이면 배율(--z)이 1이라 무대 좌표가 화면 좌표와 같다. 2배로 찍어 선명하게 둔다.
const page = await browser.newPage({ viewport: { width: 1800, height: 1000 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
await page.goto(url, { waitUntil: 'networkidle' });
await page.addStyleTag({ content: '.site-header{display:none!important}.rv{opacity:1!important}.hero-dots{display:none}' +
    // 리포트 구역은 물결 위쪽이 흰 바탕이라 잘라 낸 왼쪽 위 귀퉁이가 하얗게 남는다. 찍을 때만 바탕을 물결 색으로 채운다.
    '.n-1332-2148{background:#5eb6f6!important}' });
// ONLY=how,how-2 처럼 주면 그 그림만 다시 찍는다.
const only = process.env.ONLY?.split(',');
for (const [name, selector, x, y, w, h, state] of SHOTS) {
  if (only && !only.includes(name)) continue;
  if (state !== undefined) {
    await page.evaluate((i) => document.querySelectorAll('#how [data-acc-state]').forEach((s, k) => (s.hidden = k !== i)), state);
    await page.waitForTimeout(400);
  }
  // 구역 전체를 찍은 뒤 무대 좌표만큼 잘라 낸다(2배 해상도라 좌표도 2배).
  const png = await page.locator(selector).first().screenshot();
  await sharp(png)
    .extract({ left: x * 2, top: y * 2, width: w * 2, height: h * 2 })
    .webp({ quality: 82 })
    .toFile(path.join(out, `${name}.webp`));
  console.log(name, `${w * 2}x${h * 2}`);
}
await browser.close();
