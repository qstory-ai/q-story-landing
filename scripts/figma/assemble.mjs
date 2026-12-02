// out/*.html 조각을 묶어 landing/index.html 을 만든다. 시안은 Figma 1401:1381(웹사이트01~16).
// node assemble.mjs <outDir> <landingDir>
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { faqData, mobileHeader, mobileSections } from './mobile.mjs';
import { mobileHeroSizes, mobileSrcset } from '../responsive-images.mjs';

const [outDir, landingDir] = process.argv.slice(2).map((p) => path.resolve(p));
const require = createRequire(path.join(landingDir, 'package.json'));
const { JSDOM } = require('jsdom');
const { document } = new JSDOM('<body></body>').window;

const load = (id) => {
  const holder = document.createElement('div');
  holder.innerHTML = fs.readFileSync(path.join(outDir, `${id}.html`), 'utf8');
  return holder.firstElementChild;
};
const node = (root, id) => {
  const el = root.querySelector(`.n-${id.replace(/:/g, '-').replace(/;/g, '_')}`);
  if (!el) throw new Error(`node ${id} missing`);
  return el;
};
const retag = (el, tag, attrs = {}) => {
  const next = document.createElement(tag);
  for (const a of el.attributes) next.setAttribute(a.name, a.value);
  for (const [k, v] of Object.entries(attrs)) next.setAttribute(k, v);
  while (el.firstChild) next.appendChild(el.firstChild);
  el.replaceWith(next);
  return next;
};
const art = (root, height, extra = '') => `<div class="art fig${extra}" style="--h:${height}px">${root.outerHTML}</div>`;
const playerLink = (location) => ({ href: '#start', 'data-player-link': '', 'data-cta-location': location });

const M = mobileSections();

// ---- 머리글: 첫 화면 시안의 메뉴 막대(1332:1835)를 그대로 고정 머리글로 쓴다.
const hero1 = load('1332-1793');
const nav = node(hero1, '1332:1835');
nav.remove();
const logo = retag(node(nav, '1332:1836'), 'a', { href: '#top', 'aria-label': 'Q-Story 홈' });
logo.querySelector('img').setAttribute('alt', 'Q-Story');
const menu = retag(node(nav, '1332:1848'), 'nav', { 'aria-label': '주요 메뉴' });
menu.classList.add('header-nav');
[['1332:1849', '#about'], ['1332:1850', '#how'], ['1332:1851', '#together'], ['1332:1852', '#faq']].forEach(([id, href]) =>
  retag(node(menu, id), 'a', { href }),
);
// 메뉴 순서는 사이트 전체에서 소개 - 이용방법 - 자주 묻는 질문 - 함께하기로 통일한다(시안은 함께하기가 FAQ 앞).
menu.append(node(menu, '1332:1851'));
const headerStart = retag(node(nav, '1332:1854'), 'a', playerLink('header'));
// 시안에는 무료 체험하기만 있지만, 가입한 보호자가 바로 서비스로 들어가도록 로그인/회원가입을 그 앞에 둔다(main 랜딩과 같게).
headerStart.insertAdjacentHTML(
  'beforebegin',
  '<a class="header-login" data-app-login data-cta-location="header-login" href="https://demo.qstory.ai.kr/login">로그인/회원가입</a>',
);
retag(node(nav, '1332:1855'), 'button', {
  type: 'button',
  'aria-label': '메뉴 열기',
  'aria-expanded': 'false',
  'aria-controls': 'site-menu',
  'data-menu-button': '',
});

const header = `<header class="site-header" data-header>
      <div class="header-bar">${art(nav, 84)}</div>
      ${mobileHeader(logo.querySelector('img').getAttribute('src'))}
      <div class="site-menu" id="site-menu" hidden data-menu>
        <nav aria-label="전체 메뉴">
          <a href="#about">Q-Story 소개</a>
          <a href="#how">이용방법</a>
          <a href="#faq">자주 묻는 질문</a>
          <a href="#together">함께하기</a>
          <a href="/partner" data-partner-link data-cta-location="menu-partner">협업 문의하기</a>
        </nav>
        <div class="site-menu-actions">
          <a class="menu-login" data-app-login data-cta-location="menu-login" href="https://demo.qstory.ai.kr/login">로그인/회원가입</a>
          <a class="menu-start" data-player-link data-cta-location="menu" href="#start">무료로 체험하기</a>
        </div>
      </div>
    </header>`;

// 자동 넘김 정지/재생 버튼. 누르면 aria-pressed가 true가 되고 main.js가 자동 넘김을 멈춘다.
const autoToggle = (name) =>
  `<button type="button" class="auto-toggle auto-toggle--${name}" data-auto-toggle aria-pressed="false" aria-label="자동 넘김 멈추기"><span class="auto-toggle-icon" aria-hidden="true"></span></button>`;

// ---- 첫 화면: 시안 세 장(보라·분홍·초록)을 겹쳐 두고 차례로 넘긴다.
const heroDefs = [
  { root: hero1, nav: null, cta: '1332:1798', how: '1332:1800', title: '1332:1796', label: '아이에게 좋은 시간을, 부모에게도 나만의 시간을' },
  { root: load('1332-1865'), nav: '1332:1877', cta: '1332:1872', title: '1332:1870', label: '동화 속 친구에게 직접 질문해보세요' },
  { root: load('1332-1919'), nav: '1332:1929', cta: '1332:1927', title: '1332:1925', label: '정답을 찾는 아이보다 질문을 만드는 아이로' },
];
const slides = heroDefs
  .map((h, i) => {
    if (h.nav) node(h.root, h.nav).remove();
    retag(node(h.root, h.cta), 'a', playerLink(`hero-${i + 1}`));
    if (h.how) retag(node(h.root, h.how), 'a', { href: '#how', 'data-cta-location': 'hero-how' });
    retag(node(h.root, h.title), i === 0 ? 'h1' : 'h2');
    const on = i === 0;
    return `<div class="slide${on ? ' is-on' : ''}" data-slide="${i}" role="group" aria-roledescription="슬라이드" aria-label="${i + 1} / 3: ${h.label}"${on ? '' : ' aria-hidden="true" inert'}>${h.root.outerHTML}</div>`;
  })
  .join('');
// 시안에는 넘김 점이 없다. 아래 가운데에 작은 점 세 개를 직접 그린다(landing.css .hero-dot).
const dots = heroDefs
  .map((h, i) => `<button type="button" class="hero-dot" data-dot="${i}" aria-label="${i + 1}번 슬라이드 보기"${i === 0 ? ' aria-current="true"' : ''}></button>`)
  .join('');
const hero = `<section class="sec" id="top" aria-roledescription="캐러셀" aria-label="Q-Story 소개" data-carousel>
        <div class="art fig hero-art" style="--h:900px">${slides}<div class="hero-dots">${dots}${autoToggle('hero')}</div></div>
        ${M.top}
      </section>`;

// ---- 일반 구역
// 연구 구역의 협력 기관 "자세히 보기"는 각 기관 사이트로 새 탭에서 연다.
const PARTNERS = {
  meso: 'https://www.instagram.com/mesocnf/',
  lab: 'https://childlab.yonsei.ac.kr/',
};
const outLink = (href, name) => ({ href, target: '_blank', rel: 'noopener noreferrer', 'aria-label': `${name} 자세히 보기(새 창)` });
const researchLinks = (root) => {
  for (const [id, href, label] of [
    ['1332:1765', PARTNERS.meso, '연세대학교 아동가족학회 MESO'],
    ['1332:1770', PARTNERS.lab, '연세대학교 발달심리 연구실'],
  ]) {
    const link = retag(node(root, id), 'a', outLink(href, label));
    link.insertAdjacentHTML('afterbegin', `<span class="sr-only">${label} </span>`);
  }
};

const plain = (id, h, { secId, heading, label, mobile, tweak } = {}) => {
  const root = load(id);
  if (heading) retag(node(root, heading), 'h2');
  tweak?.(root);
  const attrs = secId ? ` id="${secId}"` : '';
  return `<section class="sec"${attrs}${label ? ` aria-label="${label}"` : ''}>
        ${art(root, h)}
        ${M[mobile]}
      </section>`;
};

// ---- 이용 방법(웹사이트07~09): 세 상태 화면을 겹쳐 두고, 항목을 누르면 그 상태로 바꾼다.
// 누를 영역은 상태마다 시안의 항목 자리(펼친 카드 494x184, 접힌 알약 490x81)에 둔다.
const accItems = ['이야기 속으로 빠져들어요', '큐돌이와 생각을 나눠요', '이야기 너머로 생각을 넓혀요'];
const accStates = [
  { id: '1332-1984', title: '1332:1988', boxes: [[125, 363.23, 1], [125, 571.87, 0], [125.02, 677.07, 0]] },
  { id: '1332-2045', title: '1332:2053', boxes: [[125.02, 362.23, 0], [125.74, 470.2, 1], [125.02, 677.07, 0]] },
  { id: '1332-2086', title: '1332:2095', boxes: [[125.02, 362.23, 0], [125.02, 467.18, 0], [124.71, 573.47, 1]] },
];
const accHtml = accStates
  .map((s, i) => {
    const root = load(s.id);
    retag(node(root, s.title), 'h2');
    const buttons = s.boxes
      .map(([x, y, open], k) => {
        const [w, h] = open ? [494.29, 184.03] : [490, 81];
        return `<button type="button" class="acc-hit" data-acc-item="${k}" aria-expanded="${open ? 'true' : 'false'}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">${accItems[k]}</button>`;
      })
      .join('');
    return `<div class="acc-state" data-acc-state="${i}"${i === 0 ? '' : ' hidden'}>${root.outerHTML}${buttons}</div>`;
  })
  .join('');
const how = `<section class="sec" id="how" aria-label="이용 방법">
        <div class="art fig" style="--h:900px" data-acc>${accHtml}${autoToggle('acc')}</div>
        ${M.how}
      </section>`;

// ---- 시작하기(CTA)
const cta = load('1332-2323');
retag(node(cta, '1332:2326'), 'h2');
retag(node(cta, '1332:2329'), 'a', playerLink('start'));
const ctaSec = `<section class="sec sec--purple" id="start" aria-label="무료 체험 시작">
        <div class="art fig" style="--h:505px">${cta.outerHTML}<p class="cta-status" data-cta-status aria-live="polite"></p></div>
        ${M.start}
      </section>`;

// ---- 자주 묻는 질문: 머리말은 시안 그대로, 목록은 열고 닫을 수 있게 흐름 배치로 다시 짠다.
const faqRoot = load('1332-2332');
const faqTitle = retag(node(faqRoot, '1332:2333'), 'h2');
const faqSub = node(faqRoot, '1332:2335');
const chevron = '<span class="faq-chev" aria-hidden="true"><img alt="" src="/assets/figma/faq/ef171.svg"></span>';
const faqList = faqData
  .map(
    ([q, a], i) => `<details class="faq-item"${i === 0 ? ' open' : ''}>
            <summary><span class="faq-q">Q</span><span class="faq-text">${q}</span>${chevron}</summary>
            <p class="faq-a">${a}</p>
          </details>`,
  )
  .join('\n          ');
const faqSec = `<section class="sec" id="faq" aria-label="자주 묻는 질문">
        <div class="art fig faq-art">
          <div class="faq-head">${faqTitle.outerHTML}${faqSub.outerHTML}</div>
          <div class="faq-list">
          ${faqList}
          </div>
        </div>
        ${M.faq}
      </section>`;

// ---- 함께하기: 카드 두 장과 아래 '함께하기' 버튼 모두 협업 문의로 잇는다.
const together = load('1332-2354');
retag(node(together, '1332:2355'), 'h2');
retag(node(together, '1346:9036'), 'a', { href: '/partner', 'data-partner-link': '', 'data-cta-location': 'together' });
retag(node(together, '1332:2361'), 'a', { href: '/partner', 'data-partner-link': '', 'data-cta-location': 'together-school' });
retag(node(together, '1332:2366'), 'a', { href: '/partner', 'data-partner-link': '', 'data-cta-location': 'together-publisher' });
const togetherSec = `<section class="sec" id="together" aria-label="함께하기">
        ${art(together, 726)}
        ${M.together}
      </section>`;

// ---- 바닥글
const foot = load('1332-2373');
node(foot, '1332:2375').innerHTML =
  '<a href="#about">Q-story 소개</a>   <a href="#how">이용방법</a>   <a href="#faq">FAQ</a>   <a href="#together">함께하기</a>';
node(foot, '1332:2377').innerHTML = '<a href="mailto:qstoryai@gmail.com" data-email>qstoryai@gmail.com</a>';
node(foot, '1332:2380').innerHTML = '전화번호: <a href="tel:010-7543-6779">010-7543-6779</a>';
retag(node(foot, '1332:2383'), 'button', { type: 'button', 'data-legal': 'privacy' });
retag(node(foot, '1332:2384'), 'button', { type: 'button', 'data-legal': 'terms' });
node(foot, '1332:2381').innerHTML = '© <span data-year>2026</span> Q-Story. All rights reserved.';
for (const id of ['1332:2374', '1332:2376', '1332:2379']) retag(node(foot, id), 'h2');
node(foot, '1332:2386').querySelector('img')?.setAttribute('alt', 'Q-Story');
const legalNote = document.createElement('p');
legalNote.className = 'footer-legal-note';
legalNote.setAttribute('data-legal-note', '');
legalNote.setAttribute('aria-live', 'polite');
foot.appendChild(legalNote);
const footer = `<footer class="site-footer sec--purple">
      ${art(foot, 576.19)}
      ${M.footer}
    </footer>`;

const sections = [
  hero,
  plain('1332-1966', 900, { secId: 'about', heading: '1332:1970', label: '부모의 마음', mobile: 'about' }),
  plain('1332-2399', 900, { heading: '1332:2466', label: 'Q-Story의 독서', mobile: 'compare' }),
  plain('1332-1760', 900, { secId: 'research', heading: '1332:1789', label: '연구 기반 설계', mobile: 'research', tweak: researchLinks }),
  how,
  plain('1332-2119', 900, { heading: '1332:2122', label: '교육적 지향점', mobile: 'think' }),
  plain('1332-2148', 900, { heading: '1332:2161', label: '리포트', mobile: 'report' }),
  plain('1332-2276', 896, { heading: '1332:2308', label: 'Q-Story가 주는 시간', mobile: 'benefit' }),
  ctaSec,
  faqSec,
  togetherSec,
].join('\n\n      ');

// 머리글(로고) 밖의 그림은 모두 지연 로딩한다. 화면에 보이는 그림은 배치가 끝나는 즉시 받고, 아래쪽 그림은 스크롤해 다가올 때 받는다.
// 모바일에서 숨긴 데스크톱 무대(display:none)의 그림도 지연 로딩이라 받지 않는다. 데스크톱에서 숨긴 모바일 그림도 마찬가지다.
const lazy = (markup) =>
  markup.replace(/<img\b[^>]*>/g, (tag) => (/\sloading=/.test(tag) ? tag : tag.replace('<img', '<img loading="lazy" decoding="async"')));

const DESCRIPTION =
  '아이에게 좋은 시간을, 부모에게도 나만의 시간을. 큐스토리(Q-Story)는 아이가 스스로 이야기를 즐기고, 질문과 대화를 통해 생각을 넓혀가는 AI 인터랙티브 동화입니다. 읽기 전의 호기심부터 이야기 속 대화, 읽은 뒤의 탐구와 창작까지 함께합니다.';
const TITLE = '큐스토리 | 아이가 직접 참여하는 AI 인터랙티브 동화';

const html = `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#7550d3" />
    <meta name="google-site-verification" content="izJaBQ-itL7yJEHVC8X6aEsfW_dO1H7CrOh0iZlty-k" />
    <meta name="naver-site-verification" content="6b6799a44fcb1a6511288230f34c55568d38e7da" />
    <meta name="description" content="${DESCRIPTION}" />
    <link rel="canonical" href="https://qstory.ai.kr/" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="ko_KR" />
    <meta property="og:site_name" content="큐스토리" />
    <meta property="og:url" content="https://qstory.ai.kr/" />
    <meta property="og:title" content="${TITLE}" />
    <meta property="og:description" content="${DESCRIPTION}" />
    <meta property="og:image" content="https://qstory.ai.kr/assets/hero-tablet-v2.webp" />
    <meta property="og:image:type" content="image/webp" />
    <meta property="og:image:width" content="2480" />
    <meta property="og:image:height" content="1300" />
    <meta property="og:image:alt" content="큐스토리의 태블릿 동화 화면" />
    <meta name="twitter:card" content="summary_large_image" />
    <title>${TITLE}</title>
    <link rel="icon" href="/assets/qstory-icon.png" type="image/png" />
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebSite",
            "@id": "https://qstory.ai.kr/#website",
            "url": "https://qstory.ai.kr/",
            "name": "큐스토리",
            "alternateName": ["Q-Story", "QStory"],
            "inLanguage": "ko-KR",
            "publisher": { "@id": "https://qstory.ai.kr/#organization" }
          },
          {
            "@type": "Organization",
            "@id": "https://qstory.ai.kr/#organization",
            "url": "https://qstory.ai.kr/",
            "name": "큐스토리",
            "alternateName": "Q-Story",
            "logo": "https://qstory.ai.kr/assets/qstory-logo.png",
            "email": "qstoryai@gmail.com",
            "sameAs": ["https://www.instagram.com/qstory.official/"]
          }
        ]
      }
    </script>
    <link rel="preload" href="/assets/figma/hero1/0af1a.webp" as="image" type="image/webp" media="(min-width: 768px)" fetchpriority="high" />
    <link rel="preload" href="/assets/mobile/hero.webp" as="image" type="image/webp" media="(max-width: 767px)" imagesrcset="${mobileSrcset('hero')}" imagesizes="${mobileHeroSizes}" fetchpriority="high" />
    <link rel="preload" href="/src/generated/round-bold.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="/src/generated/round-extrabold.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="/src/landing.css" />
    <link rel="stylesheet" href="/src/mobile.css" />
    <script>
      // 시안(1440px)을 화면 폭에 맞춰 줄인다. 첫 화면이 튀지 않게 그리기 전에 정한다.
      document.documentElement.style.setProperty('--z', String(window.innerWidth < 768 ? 1 : (window.innerWidth * 0.8) / 1440));
    </script>
    <script type="module" src="/src/main.js"></script>
  </head>
  <body>
    <a class="skip-link" href="#main">본문으로 건너뛰기</a>

    ${header}

    <main id="main">
      ${lazy(sections)}
    </main>

    ${lazy(footer)}
  </body>
</html>
`;
fs.writeFileSync(path.join(landingDir, 'index.html'), html);

// ---- 협업 문의(partner.html)도 같은 머리글을 쓴다. 구역 이동 링크는 첫 화면(/) 기준으로 바꾸고 "함께하기"에 현재 위치 표시를 단다.
// partner.html의 <!-- figma-header --> … <!-- /figma-header --> 사이를 통째로 갈아 끼운다.
const partnerHeader = header
  .replace(/href="#top"/g, 'href="/"')
  .replace(/href="#(\w+)"/g, 'href="/#$1"')
  .replace(/(<a class="n-1332-1851" href="\/#together")/, '$1 aria-current="page"')
  .replace(/(<a href="\/#together")>/, '$1 aria-current="page">')
  .replace(/data-cta-location="(header|header-login|header-mobile|header-mobile-login|menu|menu-login|menu-partner)"/g, 'data-cta-location="partner-$1"');
const partnerFile = path.join(landingDir, 'partner.html');
const partnerSrc = fs.readFileSync(partnerFile, 'utf8');
const marks = /(<!-- figma-header -->)[\s\S]*?(<!-- \/figma-header -->)/;
if (!marks.test(partnerSrc)) throw new Error('partner.html에 figma-header 표시가 없다');
fs.writeFileSync(partnerFile, partnerSrc.replace(marks, (_, open, close) => `${open}\n    ${partnerHeader}\n    ${close}`));
fs.copyFileSync(path.join(outDir, 'figma.css'), path.join(landingDir, 'src/figma.css'));
console.log('index.html', html.length);
