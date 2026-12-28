// Figma get_design_context(React+Tailwind) 출력 -> 노드별 CSS 클래스 + HTML 조각.
// node convert.mjs <figDir> <landingDir> <outDir> [--1920]
// --1920: 1920 시안(1656:631). 에셋 폴더는 folders1920.mjs 를 쓰고, 글씨 크기는 시안 값 그대로 둔다
// (1920 시안은 이미 디자인시스템 Web 글씨 규격으로 그려져 있다).
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { FOLDER_1920 } from './folders1920.mjs';

const args = process.argv.slice(2);
const STAGE_1920 = args.includes('--1920');
const [figDir, landingDir, outDir] = args.filter((a) => !a.startsWith('--')).map((p) => path.resolve(p));
const require = createRequire(path.join(landingDir, 'package.json'));
const { JSDOM } = require('jsdom');

const PREFIX_FOLDER = {
  '459b84e7-c3af-4c16-8e88-3f6295bd4168': 'hero1',
  'fbd18c78-cecb-41c9-b8d4-b3100ddaa9d1': 'hero2',
  'c8cec956-e08e-40eb-acd7-54949b0d308f': 'hero3',
  '204394d4-be24-43a4-8760-a03ff9ef1a7a': 'problem',
  'aec9ca96-8f1a-4b05-97d8-4811c4078505': 'compare',
  'd32f6bb2-3617-4f34-bce4-4e0419415bde': 'research',
  '108d7af4-15fb-47ee-9221-eb237af76d2e': 'point1',
  '27188938-a112-4eef-988c-d27f8aa801fc': 'point1b',
  '27a745fb-611e-4ace-a84d-105535a9d0da': 'point1c',
  'cb35a0df-d99b-46aa-8f24-a73764abb222': 'think',
  '8081e4c3-f375-4aae-b7c5-aa06b818e7c6': 'report',
  '87b59c89-9714-4c77-b181-42fe08514db1': 'benefit',
  '281f8857-40e3-4e8a-9c17-1ccd12f0b607': 'cta',
  '685063ac-7748-4792-b3f3-7517d85f1d1c': 'faq',
  '6dd2785b-de02-44ba-b56d-0c9c17d4715f': 'together',
  'eb030b02-f562-4e02-9e53-e754cce461f7': 'footer',
};
if (STAGE_1920) {
  for (const k of Object.keys(PREFIX_FOLDER)) delete PREFIX_FOLDER[k];
  Object.assign(PREFIX_FOLDER, FOLDER_1920);
}
const assetRoot = path.join(landingDir, 'public/assets/figma');
// 1920 시안은 같은 그림을 여러 프레임이 함께 쓰므로 lp* 폴더 안에서만 찾는다(예전 시안 폴더와 섞지 않음).
const folders = fs.readdirSync(assetRoot).filter((f) => !STAGE_1920 || f.startsWith('lp'));
const findAsset = (folder, rawFile) => {
  // 비트맵(png·jpg)은 WebP로 바꿔 두었으니 같은 이름의 .webp가 있으면 그걸 쓴다.
  const webp = rawFile.replace(/\.(png|jpe?g)$/i, '.webp');
  const has = (f, name) => fs.existsSync(path.join(assetRoot, f, name));
  const file = webp !== rawFile && (has(folder, webp) || folders.some((f) => has(f, webp))) ? webp : rawFile;
  if (folder && fs.existsSync(path.join(assetRoot, folder, file))) return `/assets/figma/${folder}/${file}`;
  const other = folders.find((f) => fs.existsSync(path.join(assetRoot, f, file)));
  if (!other) throw new Error(`asset missing: ${file}`);
  return `/assets/figma/${other}/${file}`;
};

// var(--x, fallback) -> fallback (중첩 포함)
function resolveVars(v) {
  let i;
  while ((i = v.indexOf('var(')) !== -1) {
    let depth = 0;
    let comma = -1;
    let end = -1;
    for (let j = i + 4; j < v.length; j++) {
      const ch = v[j];
      if (ch === '(') depth++;
      else if (ch === ')') {
        if (depth === 0) {
          end = j;
          break;
        }
        depth--;
      } else if (ch === ',' && depth === 0 && comma === -1) comma = j;
    }
    const fallback = comma === -1 ? '' : v.slice(comma + 1, end).trim();
    v = v.slice(0, i) + fallback + v.slice(end + 1);
  }
  return v;
}

// 굵기는 Figma보다 한 단계씩 올린다(2026-11-23 요청: 나눔스퀘어라운드가 화면에서 얇아 보임).
// Regular 400 -> Bold 700, Bold 700 -> ExtraBold 800. ExtraBold는 이 글꼴의 최대라 800 그대로.
const FONT = {
  'NanumSquareRound:Regular': ["'QStory Round','NanumSquareRound'", 700],
  'NanumSquareRound:Bold': ["'QStory Round','NanumSquareRound'", 800],
  'NanumSquareRound:ExtraBold': ["'QStory Round','NanumSquareRound'", 800],
  'NanumGothic:Bold': ["'QStory Gothic'", 800],
  'NanumGothic:ExtraBold': ["'QStory Gothic'", 800],
  // 리포트 목업 속 작은 글자와 혜택 카드 제목. 따로 글꼴을 싣지 않고 나눔스퀘어라운드로 맞춘다.
  'Noto_Sans_KR:Black': ["'QStory Round','NanumSquareRound'", 800],
  'Noto_Sans_KR:Bold': ["'QStory Round','NanumSquareRound'", 800],
  'Noto_Sans_KR:Medium': ["'QStory Round','NanumSquareRound'", 700],
  'Noto_Sans_KR:DemiLight': ["'QStory Round','NanumSquareRound'", 700],
  'Noto_Sans_KR:Regular': ["'QStory Round','NanumSquareRound'", 700],
  'Pretendard:Bold': ["'QStory Round','NanumSquareRound'", 800],
  // 겨울 배너 수정안(3443:12239). 큰 제목은 카페24 써라운드, 손글씨는 나눔손글씨 펜을 이름만 바꿔 싣는다(resources/fonts/README.md).
  // 손글씨 자리(PDH, 류뚱체)와 주문서 제목(G마켓 산스)은 앱 상세 페이지와 같은 이유로 대신한다.
  'Cafe24_Ssurround:Bold': ["'QStory Title','QStory Round','NanumSquareRound'", 700],
  'Ownglyph_PDH:Regular': ["'QStory Pen','QStory Round','NanumSquareRound'", 400],
  'Ownglyph_ryurue:Regular': ["'QStory Pen','QStory Round','NanumSquareRound'", 400],
  'Gmarket_Sans_TTF:Bold': ["'QStory Round','NanumSquareRound'", 800],
};

// 디자인시스템(Figma 140:33 > Qstory > Typography 176:1439) 글씨 규격. 시안 크기를 가까운 단계로 옮긴다.
// [크기, 줄 높이, 자간]. 굵기는 손대지 않는다(사용자 요청으로 한 단계 올린 값 유지).
// 정수가 아닌 크기와 12px 미만은 앱 화면 목업 속 글자라 제외한다.
const TYPE_SCALE = {
  60: ['48px', '60px', '-0.01em'], // Display
  50: ['48px', '60px', '-0.01em'], // Display
  45: ['36px', '46px', '-0.01em'], // Heading 1
  40: ['30px', '40px', '-0.01em'], // Heading 2
  34: ['30px', '40px', '-0.01em'], // Heading 2
  28: ['30px', '40px', '-0.01em'], // Heading 2
  35: ['24px', '34px', '0'], // Heading 3
  30: ['24px', '34px', '0'], // Heading 3
  25: ['24px', '30px', '0'], // Heading 4
  24: ['24px', '30px', '0'], // Heading 4
  20: ['18px', '24px', '0'], // Body Large
  15: ['14px', '22px', '0'], // Body Small
  13: ['12px', '18px', '0'], // Caption
  12: ['12px', '18px', '0'], // Caption
};
function applyTypeScale(decl) {
  const m = /^(\d+)px$/.exec(decl['font-size'] ?? '');
  const step = m && TYPE_SCALE[m[1]];
  if (!step) return;
  const [size, lineHeight, spacing] = step;
  decl['font-size'] = size;
  // line-height 0은 줄 높이를 자식 글자에 맡긴 묶음이라 그대로 둔다.
  if (decl['line-height'] !== undefined && decl['line-height'] !== '0') decl['line-height'] = lineHeight;
  decl['letter-spacing'] = spacing;
}
const isLength = (v) => /^-?[\d.]+(px|%|em|rem)?$/.test(v) || v === '0';
const isColor = (v) => /^(#|rgba?\(|hsla?\(|white|black|transparent)/.test(v);

const fixCalc = (v) => v.replace(/calc\(([^()]*)\)/g, (_, inner) => `calc(${inner.replace(/([\d%a-z)])([+-])(?=[\d.(])/g, '$1 $2 ')})`);

function convert(classList) {
  const d = {};
  let tx = null;
  let ty = null;
  let sx = null;
  let sy = null;
  let gradDir = null;
  let gradFrom = 'transparent';
  let gradTo = 'transparent';
  const transforms = [];
  const set = (k, v) => {
    d[k] = typeof v === 'string' ? fixCalc(v) : v;
  };
  for (const raw of classList) {
    const c = raw.replace(/\\\//g, '/');
    const arb = c.match(/^(-?)([a-z0-9-]*?)-?\[(.+)\]$/);
    if (c.startsWith('[') && c.endsWith(']')) {
      const [prop, ...rest] = c.slice(1, -1).split(':');
      set(prop, resolveVars(rest.join(':').replace(/_/g, ' ')));
      continue;
    }
    if (arb) {
      const neg = arb[1] === '-';
      const key = arb[2];
      let v = arb[3];
      if (!v.includes('url(')) v = v.replace(/_/g, ' ');
      if (key === 'font' && v.startsWith('family-name:')) v = v.slice('family-name:'.length);
      v = resolveVars(v);
      if (neg) v = `-${v}`;
      switch (key) {
        case 'left':
        case 'top':
        case 'right':
        case 'bottom':
        case 'inset':
          set(key, v);
          break;
        case 'w':
          set('width', v);
          break;
        case 'h':
          set('height', v);
          break;
        case 'size':
          set('width', v);
          set('height', v);
          break;
        case 'min-w':
          set('min-width', v);
          break;
        case 'max-w':
          set('max-width', v);
          break;
        case 'min-h':
          set('min-height', v);
          break;
        case 'bg':
          set('background-color', v);
          break;
        case 'text':
          if (v.startsWith('color:')) set('color', v.slice(6));
          else if (v.startsWith('length:')) set('font-size', v.slice(7));
          else if (isLength(v)) set('font-size', v);
          else set('color', v);
          break;
        case 'font': {
          // 밑줄은 위에서 공백으로 바뀌므로 표의 이름(밑줄)으로 되돌려 찾는다.
          const name = v.replace(/^'|'$/g, '').replace(/ /g, '_');
          if (FONT[name]) {
            set('font-family', FONT[name][0]);
            set('font-weight', FONT[name][1]);
          } else if (/^\d+$/.test(v)) set('font-weight', v);
          break;
        }
        case 'leading':
          set('line-height', v);
          break;
        case 'tracking':
          // Figma 토큰은 -1%처럼 글자 크기 대비 비율로 온다. letter-spacing의 %는 브라우저마다 달라 em으로 바꾼다.
          set('letter-spacing', v.endsWith('%') ? `${parseFloat(v) / 100}em` : v);
          break;
        case 'rounded':
          set('border-radius', v);
          break;
        case 'rounded-tl':
          set('border-top-left-radius', v);
          break;
        case 'rounded-tr':
          set('border-top-right-radius', v);
          break;
        case 'rounded-bl':
          set('border-bottom-left-radius', v);
          break;
        case 'rounded-br':
          set('border-bottom-right-radius', v);
          break;
        case 'border':
          if (v.startsWith('length:')) set('border-width', v.slice(7));
          else if (isLength(v)) set('border-width', v);
          else set('border-color', v);
          break;
        case 'shadow':
          set('box-shadow', v);
          break;
        case 'drop-shadow':
          set('filter', `drop-shadow(${v})`);
          break;
        case 'gap':
          set('gap', v);
          break;
        case 'p':
          set('padding', v);
          break;
        case 'px':
          set('padding-left', v);
          set('padding-right', v);
          break;
        case 'py':
          set('padding-top', v);
          set('padding-bottom', v);
          break;
        case 'pt':
          set('padding-top', v);
          break;
        case 'pb':
          set('padding-bottom', v);
          break;
        case 'pl':
          set('padding-left', v);
          break;
        case 'pr':
          set('padding-right', v);
          break;
        case 'rotate':
          set('rotate', v);
          break;
        case 'skew-x':
          transforms.push(`skewX(${v})`);
          break;
        case 'flex':
          set('flex', v);
          break;
        case 'opacity':
          set('opacity', v);
          break;
        case 'from':
          gradFrom = v;
          break;
        case 'to':
          gradTo = v;
          break;
        case 'blur':
          set('filter', `blur(${v})`);
          break;
        case 'border-t':
          set('border-top-width', v.replace(/^length:/, ''));
          break;
        // 줄 간격을 좁히려고 시안이 음수 바깥 여백을 쓴다(LP-11 리포트 화면 발화 두 줄).
        case 'mb':
          set('margin-bottom', v);
          break;
        case 'mt':
          set('margin-top', v);
          break;
        // AD-02 큐돌이 그림은 마스크로 잘라 쓴다.
        case 'mask-position':
          set('mask-position', v);
          break;
        case 'mask-size':
          set('mask-size', v);
          break;
        // 겨울 배너 수정안 큰 제목의 그림자.
        case 'text-shadow':
          set('text-shadow', v);
          break;
        default:
          if (process.env.LIST_UNKNOWN) { (globalThis.unk ??= new Set()).add(raw); break; }
          throw new Error(`unknown arbitrary class ${raw}`);
      }
      continue;
    }
    switch (c) {
      case 'decoration-from-font':
        set('text-decoration-thickness', 'from-font');
        break;
      case 'decoration-solid':
        set('text-decoration-style', 'solid');
        break;
      // 겨울 배너 수정안(3443:12239)에서 새로 나온 클래스.
      case 'line-through':
        set('text-decoration-line', 'line-through');
        break;
      case 'border-dashed':
        set('border-style', 'dashed');
        break;
      case 'leading-none':
        set('line-height', '1');
        break;
      case 'opacity-18':
        set('opacity', '0.18');
        break;
      case 'rotate-5':
        set('rotate', '5deg');
        break;
      case 'rotate-10':
        set('rotate', '10deg');
        break;
      case '-rotate-4':
        set('rotate', '-4deg');
        break;
      case '-rotate-14':
        set('rotate', '-14deg');
        break;
      case 'underline':
        set('text-decoration-line', 'underline');
        break;
      case 'cursor-pointer':
        set('cursor', 'pointer');
        break;
      case 'text-left':
        set('text-align', 'left');
        break;
      case 'bg-gradient-to-b':
        gradDir = 'to bottom';
        break;
      case 'opacity-85':
        set('opacity', '0.85');
        break;
      case 'opacity-25':
        set('opacity', '0.25');
        break;
      case 'border-6':
        set('border-width', '6px');
        break;
      case 'border-7':
        set('border-width', '7px');
        break;
      case 'gap-px':
        set('gap', '1px');
        break;
      case 'min-w-full':
        set('min-width', '100%');
        break;
      case 'rotate-14':
        set('rotate', '14deg');
        break;
      case 'rotate-12':
        set('rotate', '12deg');
        break;
      case '-rotate-18':
        set('rotate', '-18deg');
        break;
      case 'rotate-6':
        set('rotate', '6deg');
        break;
      case '-rotate-9':
        set('rotate', '-9deg');
        break;
      case '-rotate-12':
        set('rotate', '-12deg');
        break;
      case 'bottom-0':
        set('bottom', '0');
        break;
      case 'mask-alpha':
        set('mask-mode', 'alpha');
        break;
      case 'mask-intersect':
        set('mask-composite', 'intersect');
        break;
      case 'mask-no-clip':
        set('mask-clip', 'no-clip');
        break;
      case 'mask-no-repeat':
        set('mask-repeat', 'no-repeat');
        break;
      case 'justify-end':
        set('justify-content', 'flex-end');
        break;
      case 'min-h-px':
        set('min-height', '1px');
        break;
      case 'items-end':
        set('align-items', 'flex-end');
        break;
      case 'font-black':
        set('font-weight', 800);
        break;
      case 'font-bold':
        set('font-weight', 800);
        break;
      case 'font-medium':
        set('font-weight', 700);
        break;
      case 'font-normal':
        set('font-weight', 700);
        break;
      case 'self-stretch':
        set('align-self', 'stretch');
        break;
      case 'h-px':
        set('height', '1px');
        break;
      case 'right-0':
        set('right', '0');
        break;
      case 'absolute':
      case 'relative':
        set('position', c);
        break;
      case 'block':
      case 'flex':
      case 'contents':
        set('display', c);
        break;
      case 'size-full':
        set('width', '100%');
        set('height', '100%');
        break;
      case 'w-full':
        set('width', '100%');
        break;
      case 'h-full':
        set('height', '100%');
        break;
      case 'w-0':
        set('width', '0');
        break;
      case 'h-0':
        set('height', '0');
        break;
      case 'inset-0':
        set('inset', '0');
        break;
      case 'top-0':
        set('top', '0');
        break;
      case 'left-0':
        set('left', '0');
        break;
      case 'left-1/2':
        set('left', '50%');
        break;
      case 'top-1/2':
        set('top', '50%');
        break;
      case '-translate-x-1/2':
        tx = '-50%';
        break;
      case '-translate-y-1/2':
        ty = '-50%';
        break;
      case '-scale-y-100':
        sy = '-1';
        break;
      case '-scale-x-100':
        sx = '-1';
        break;
      case 'rotate-90':
        set('rotate', '90deg');
        break;
      case 'rotate-180':
        set('rotate', '180deg');
        break;
      case 'shrink-0':
        set('flex-shrink', '0');
        break;
      case 'flex-none':
        set('flex', 'none');
        break;
      case 'flex-col':
        set('flex-direction', 'column');
        break;
      case 'items-center':
        set('align-items', 'center');
        break;
      case 'items-start':
        set('align-items', 'flex-start');
        break;
      case 'justify-center':
        set('justify-content', 'center');
        break;
      case 'justify-between':
        set('justify-content', 'space-between');
        break;
      case 'content-stretch':
        set('align-content', 'stretch');
        break;
      case 'text-center':
        set('text-align', 'center');
        break;
      case 'text-white':
        set('color', '#fff');
        break;
      case 'text-black':
        set('color', '#1a1c20');
        break;
      case 'bg-white':
        set('background-color', '#fff');
        break;
      case 'whitespace-nowrap':
        set('white-space', 'nowrap');
        break;
      case 'whitespace-pre':
        set('white-space', 'pre');
        break;
      case 'whitespace-pre-wrap':
        set('white-space', 'pre-wrap');
        break;
      case 'overflow-clip':
        set('overflow', 'clip');
        break;
      case 'not-italic':
        set('font-style', 'normal');
        break;
      case 'mb-0':
        set('margin-bottom', '0');
        break;
      case 'max-w-none':
        set('max-width', 'none');
        break;
      case 'min-w-px':
        set('min-width', '1px');
        break;
      case 'pointer-events-none':
        set('pointer-events', 'none');
        break;
      case 'object-cover':
        set('object-fit', 'cover');
        break;
      case 'opacity-30':
        set('opacity', '0.3');
        break;
      case 'border':
        set('border-width', '1px');
        break;
      case 'border-2':
        set('border-width', '2px');
        break;
      case 'border-3':
        set('border-width', '3px');
        break;
      case 'border-t':
        set('border-top-width', '1px');
        break;
      case 'border-solid':
        set('border-style', 'solid');
        break;
      case 'border-white':
        set('border-color', '#fff');
        break;
      default:
        // rotate-7, -rotate-55 처럼 각도만 다른 회전 클래스는 한 번에 받는다.
        if (/^-?rotate-\d+$/.test(raw)) { set('rotate', `${raw.startsWith('-') ? '-' : ''}${raw.match(/\d+/)[0]}deg`); break; }
        if (process.env.LIST_UNKNOWN) { (globalThis.unk ??= new Set()).add(raw); break; }
        throw new Error(`unknown class ${raw}`);
    }
  }
  if (gradDir) set('background-image', `linear-gradient(${gradDir}, ${gradFrom}, ${gradTo})`);
  // Figma는 채움 없는 프레임의 그림자를 내용물 모양(투명도)대로 그린다.
  // box-shadow로 두면 투명 PNG 뒤에 사각 그림자가 생기므로 drop-shadow로 바꾼다.
  const sh = d['box-shadow'];
  if (sh && !d['background-color'] && !d['background-image'] && !d['border-width'] && !sh.includes('inset')) {
    const m = sh.match(/^(\S+) (\S+) (\S+) 0px (rgba?\([^)]*\)|#\w+)$/);
    if (m) {
      delete d['box-shadow'];
      set('filter', `drop-shadow(${m[1]} ${m[2]} ${m[3]} ${m[4]})`);
    }
  }
  if (tx || ty) set('translate', `${tx ?? '0'} ${ty ?? '0'}`);
  if (sx || sy) set('scale', `${sx ?? '1'} ${sy ?? '1'}`);
  if (transforms.length) set('transform', transforms.join(' '));
  return d;
}

const sanitize = (id) => id.replace(/:/g, '-').replace(/;/g, '_');
const css = [];

fs.mkdirSync(outDir, { recursive: true });
for (const file of fs.readdirSync(figDir).filter((f) => f.endsWith('.jsx'))) {
  const src = fs.readFileSync(path.join(figDir, file), 'utf8');
  const prefix = src.match(/assetPathPrefix = "https:\/\/www\.figma\.com\/api\/mcp\/asset\/([\w-]+)"/)?.[1];
  const folder = prefix ? PREFIX_FOLDER[prefix] : null;
  if (prefix && !folder) throw new Error(`unknown prefix ${prefix}`);
  const consts = {};
  for (const m of src.matchAll(/const (\w+) = `\$\{assetPathPrefix\}\/([\w.]+)`;/g)) consts[m[1]] = m[2];
  let body = src.slice(src.indexOf('return (') + 8, src.lastIndexOf(');'));
  body = body
    .replace(/<motion\.(\w+)/g, '<$1')
    .replace(/<\/motion\.(\w+)>/g, '</$1>')
    .replace(/\u200b/g, '')
    .replace(/ style=\{\{ "--motion-design-transform"[^}]*\} as React\.CSSProperties\}/g, '')
    // 인라인 그라데이션·마스크(AD-01 책 표지, AD-02 큐돌이)는 data 속성으로 옮겼다가 walk 에서 CSS 로 바꾼다.
    .replace(/ style=\{\{ backgroundImage: "([^"]*)" \}\}/g, (_, v) => ` data-bgimg="${v}"`)
    .replace(/ style=\{\{ maskImage: `url\("\$\{(\w+)\}"\)` \}\}/g, (_, n) => ` data-mask="${findAsset(folder, consts[n])}"`)
    .replace(/className=/g, 'class=')
    .replace(/src=\{(\w+)\}/g, (_, n) => `src="${findAsset(folder, consts[n])}"`)
    .replace(/style=\{\{ containerType: "size" \}\}/g, 'data-cq="1"')
    .replace(/\baria-hidden(?=[\s>])/g, 'aria-hidden="true"')
    .replace(/\{`([^`]*)`\}/g, (_, t) => t)
    .replace(/\{"([^"]*)"\}/g, (_, t) => t)
    .replace(/<(\w+)((?:[^<>"]|"[^"]*")*?)\s*\/>/g, (_, tag, attrs) => (tag === 'img' || tag === 'br' ? `<${tag}${attrs}>` : `<${tag}${attrs}></${tag}>`));
  if (/[{}]/.test(body.replace(/"[^"]*"/g, ''))) {
    const left = body.replace(/"[^"]*"/g, '').match(/.{0,60}[{}].{0,60}/);
    throw new Error(`${file}: leftover JSX ${left?.[0]}`);
  }
  const dom = new JSDOM(`<body>${body}</body>`);
  const root = dom.window.document.body.firstElementChild;
  let anon = 0;
  const walk = (el, parentName) => {
    const id = el.getAttribute('data-node-id');
    const name = id ? `n-${sanitize(id)}` : `${parentName}-a${anon++}`;
    const decl = convert((el.getAttribute('class') ?? '').split(/\s+/).filter(Boolean));
    if (!STAGE_1920) applyTypeScale(decl);
    if (el.hasAttribute('data-cq')) decl['container-type'] = 'size';
    el.removeAttribute('data-cq');
    if (el.hasAttribute('data-bgimg')) decl['background-image'] = resolveVars(el.getAttribute('data-bgimg').replace(/\\+\//g, '/'));
    if (el.hasAttribute('data-mask')) decl['mask-image'] = `url(${el.getAttribute('data-mask')})`;
    el.removeAttribute('data-bgimg');
    el.removeAttribute('data-mask');
    el.removeAttribute('data-node-id');
    el.removeAttribute('data-name');
    el.setAttribute('class', name);
    if (el.tagName === 'IMG') {
      el.removeAttribute('width');
      el.removeAttribute('height');
    }
    css.push(`.${name}{${Object.entries(decl).map(([k, v]) => `${k}:${v}`).join(';')}}`);
    for (const node of [...el.childNodes]) {
      if (node.nodeType === 3 && node.data.includes('\n')) {
        // JSX 공백 규칙: 줄마다 앞뒤 공백을 지우고 빈 줄은 버린 뒤 한 칸으로 잇는다.
        node.data = node.data.split('\n').map((line) => line.trim()).filter(Boolean).join(' ');
      }
    }
    [...el.children].forEach((child) => walk(child, name));
  };
  walk(root, 'x');
  fs.writeFileSync(path.join(outDir, file.replace('.jsx', '.html')), root.outerHTML);
}
fs.writeFileSync(path.join(outDir, 'figma.css'), `${css.join('\n')}\n`);
console.log('rules', css.length);
if (globalThis.unk) console.log('unknown', [...globalThis.unk].join(' '));
