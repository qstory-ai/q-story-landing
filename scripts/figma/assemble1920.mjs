// out/*.html 조각을 묶어 index.html 을 만든다. 시안은 Figma "01 · 랜딩 페이지"(1656:631, LP-01~16)와 NAV(1656:1726)의 GNB·Drawer.
// 첫 화면 앞 두 장은 1-1 랜딩 페이지(2573:4557)의 AD-01·AD-02다.
// 1920px 무대다. 예전 1440 시안용 assemble.mjs와 달리 index.html만 쓴다(협업 문의 partner.html과 src/figma.css는 건드리지 않는다).
// node scripts/figma/convert.mjs scripts/figma/fig1920 . <outDir> --1920
// node scripts/figma/assemble1920.mjs <outDir> .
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
const partnerLink = (location) => ({ href: '/partner', 'data-partner-link': '', 'data-cta-location': location });
const LOGIN = 'https://demo.qstory.ai.kr/login';
const SIGNUP = 'https://demo.qstory.ai.kr/signup';
// 겨울방학 사전신청 버튼은 앱 /winter 신청 화면으로 보낸다(tracking.js winterUrl).
const WINTER = 'https://demo.qstory.ai.kr/winter';

const M = mobileSections();

// ---- 머리글: GNB·PC(1656:1737)를 고정 머리글로 쓴다.
const gnb = load('1656-1737');
const logo = retag(node(gnb, '1656:1738'), 'a', { href: '#top', 'aria-label': 'Q-Story 홈' });
logo.querySelector('img').setAttribute('alt', 'Q-Story');
const menu = retag(node(gnb, '1656:1750'), 'nav', { 'aria-label': '주요 메뉴' });
menu.classList.add('header-nav');
[['1656:1751', '#about'], ['1656:1752', '#how'], ['1656:1753', '#faq'], ['1656:1754', '#together']].forEach(([id, href]) =>
  retag(node(menu, id), 'a', { href }),
);
// 로그인/회원가입은 한 링크다. 앱의 로그인 화면에서 회원가입으로 갈 수 있다.
const login = node(gnb, '1656:1756');
login.classList.add('header-login');
for (const [k, v] of Object.entries({ href: LOGIN, 'data-app-login': '', 'data-cta-location': 'header-login' })) login.setAttribute(k, v);
retag(node(gnb, '1656:1757'), 'a', playerLink('header'));
retag(node(gnb, '1656:1758'), 'button', {
  type: 'button',
  'aria-label': '메뉴 열기',
  'aria-expanded': 'false',
  'aria-controls': 'site-menu',
  'data-menu-button': '',
});

// ---- 전체 메뉴: Drawer(1656:1810)를 오른쪽에서 여는 패널로 쓴다. 767px 이하에서는 아래 모바일 메뉴를 쓴다.
const drawer = load('1656-1810');
retag(node(drawer, '1656:1812'), 'h2', { id: 'site-menu-title' });
retag(node(drawer, '1656:1813'), 'button', { type: 'button', 'aria-label': '메뉴 닫기', 'data-menu-close': '' });
const dLogin = retag(node(drawer, '1656:1818'), 'a', { href: LOGIN, 'data-app-login': '', 'data-cta-location': 'menu-login' });
dLogin.classList.add('menu-login');
const dSignup = retag(node(drawer, '1656:1820'), 'a', { href: SIGNUP, 'data-app-signup': '', 'data-cta-location': 'menu-signup' });
dSignup.classList.add('menu-signup');
const dStart = retag(node(drawer, '1656:1822'), 'a', playerLink('menu'));
dStart.classList.add('menu-start');
retag(node(drawer, '1656:1825'), 'nav', { 'aria-label': '전체 메뉴' });
[
  ['1656:1826', { href: '#top' }],
  ['1656:1831', { href: '#about' }],
  ['1656:1836', { href: '#how' }],
  ['1656:1841', { href: '#faq' }],
  ['1656:1846', { href: '#together' }],
  ['1656:1851', partnerLink('menu-partner')],
].forEach(([id, attrs]) => retag(node(drawer, id), 'a', attrs));
// 아래쪽 이용약관·개인정보처리방침: 공개 주소가 아직 없어 바닥글과 같이 문의 메일로 안내한다.
const terms = retag(node(drawer, '1656:1857'), 'div', {});
terms.innerHTML =
  '<button type="button" data-legal="terms">이용약관</button>  ·  <button type="button" data-legal="privacy">개인정보처리방침</button>';
terms.insertAdjacentHTML('afterend', '<p class="drawer-legal-note" data-legal-note aria-live="polite"></p>');

const header = `<header class="site-header" data-header>
      <div class="header-bar">${art(gnb, 84)}</div>
      ${mobileHeader(logo.querySelector('img').getAttribute('src'))}
      <div class="site-menu" id="site-menu" hidden data-menu>
        <div class="menu-dim" data-menu-close aria-hidden="true"></div>
        <div class="drawer fig" role="region" aria-labelledby="site-menu-title">${drawer.outerHTML}</div>
        <div class="m m-menu">
          <nav aria-label="전체 메뉴">
            <a href="#about">Q-Story 소개</a>
            <a href="#how">이용방법</a>
            <a href="#faq">자주 묻는 질문</a>
            <a href="#together">함께하기</a>
            <a href="/partner" data-partner-link data-cta-location="menu-partner">고객 문의</a>
          </nav>
          <div class="site-menu-actions">
            <a class="menu-login" data-app-login data-cta-location="menu-login" href="${LOGIN}">로그인/회원가입</a>
            <a class="menu-start" data-player-link data-cta-location="menu" href="#start">무료 체험하기</a>
          </div>
        </div>
      </div>
    </header>`;

// 자동 넘김 정지/재생 버튼. 누르면 aria-pressed가 true가 되고 main.js가 자동 넘김을 멈춘다.
const autoToggle = (name) =>
  `<button type="button" class="auto-toggle auto-toggle--${name}" data-auto-toggle aria-pressed="false" aria-label="자동 넘김 멈추기"><span class="auto-toggle-icon" aria-hidden="true"></span></button>`;

// ---- 첫 화면(AD-01·AD-02·LP-01~03): 다섯 장을 겹쳐 두고 차례로 넘긴다.
// AD-01·AD-02(2874:1217·2874:1503, AD-02는 12-28 수정안 3443:12239로 바뀜)는 1-1 랜딩 페이지(2573:4557)에서 LP-01 위에 놓인 1920x1080 프레임이고,
// 각자 Nav와 "슬라이드 위치 · 1/5"·"2/5" 점을 그리고 있다. 그래서 팝업·띠 배너가 아닌 첫 화면 캐러셀의 1·2번 장으로 넣었다.
// 각 장의 메뉴 막대(Nav)는 고정 머리글과 겹치니 빼고, 장마다 그려진 진행 점도 빼서 아래 .hero-dots 한 벌로 그린다
// (LP-01~03 시안은 아직 점 세 개라 다섯 장과 맞지 않는다).
const heroDefs = [
  {
    id: '2874-1217',
    nav: '2874:1465',
    dots: '2874:1497',
    title: '2887:1227',
    label: '지금 가입하면 동화 두 편이 무료!',
    tweak: (root) => {
      // 제목은 글자를 윤곽선으로 바꾼 그림이다. 그림 대체 글로 제목을 읽게 한다.
      node(root, '2887:1227').querySelector('img').setAttribute('alt', '지금 가입하면 동화 두 편이 무료!');
      // '가입하기'는 웹앱 회원가입(COM-05 역할 선택)으로 간다.
      retag(node(root, '2885:1254'), 'a', { href: SIGNUP, 'data-app-signup': '', 'data-cta-location': 'hero-ad-signup' });
      // 카드 속 신문 그림의 서명 줄. 시안은 앞에 긴 줄표가 있지만 줄표 없이 쓴다.
      node(root, '2888:4074').textContent = '아름 기자';
    },
  },
  {
    // 12-28 겨울 배너 수정안(3443:12239)이 AD-02(2874:1503)를 대신한다.
    // 열기 전 안내, 판매 기간 구매 버튼, 판매 기간 정가 카드는 index.html에 손으로 더했다(winter-prereg.js가 바꾼다).
    id: '3443-12239',
    nav: '3443:12330',
    dots: '3443:12362',
    title: '3443:12309',
    label: '겨울방학 그림책 모험대 1기',
    tweak: (root) => {
      retag(node(root, '3443:12313'), 'a', { href: WINTER, 'data-prereg-cta': '', 'data-app-winter': '', 'data-cta-location': 'hero-ad-camp', 'data-entry-from': 'landing' });
    },
  },
  { id: '1656-632', nav: '1656:643', dots: '1656:667', cta: '1656:638', loc: 'hero-1', how: '1656:640', title: '1656:636', h1: true, label: '아이에게 좋은 시간을, 부모에게도 나만의 시간을' },
  { id: '1656-714', nav: '1992:719', dots: '1656:751', cta: '1656:721', loc: 'hero-2', title: '1656:719', label: '동화 속 친구에게 직접 질문해보세요' },
  { id: '1656-775', nav: '1992:751', dots: '1656:809', cta: '1656:782', loc: 'hero-3', title: '1656:780', label: '정답을 찾는 아이보다 질문을 만드는 아이로' },
];
const slides = heroDefs
  .map((h, i) => {
    const root = load(h.id);
    node(root, h.nav).remove();
    node(root, h.dots).remove();
    h.tweak?.(root);
    if (h.cta) retag(node(root, h.cta), 'a', playerLink(h.loc));
    if (h.how) retag(node(root, h.how), 'a', { href: '#how', 'data-cta-location': 'hero-how' });
    // 쪽 제목(h1)은 서비스 소개 문장인 LP-01 제목에 둔다. 광고 장은 h2다.
    retag(node(root, h.title), h.h1 ? 'h1' : 'h2');
    const on = i === 0;
    return `<div class="slide${on ? ' is-on' : ''}" data-slide="${i}" role="group" aria-roledescription="슬라이드" aria-label="${i + 1} / ${heroDefs.length}: ${h.label}"${on ? '' : ' aria-hidden="true" inert'}>${root.outerHTML}</div>`;
  })
  .join('');
// 점은 AD 시안의 "슬라이드 위치"(10px 점, 6px 간격, 지금 장은 21px 알약)를 CSS로 그린다. 색과 높이는 home.css에서 장마다 바꾼다.
const dots = heroDefs
  .map((h, i) => `<button type="button" class="hero-dot" data-dot="${i}" aria-label="${i + 1}번 슬라이드 보기"${i === 0 ? ' aria-current="true"' : ''}></button>`)
  .join('');
const hero = `<section class="sec" id="top" aria-roledescription="캐러셀" aria-label="Q-Story 소개" data-carousel data-hero-slide="0">
        <div class="art fig hero-art" style="--h:1080px">${slides}<div class="hero-dots">${dots}${autoToggle('hero')}</div></div>
        ${M.top}
      </section>`;

// ---- 일반 구역
const PARTNERS = {
  meso: 'https://www.instagram.com/mesocnf/',
  lab: 'https://childlab.yonsei.ac.kr/',
};
const outLink = (href, name) => ({ href, target: '_blank', rel: 'noopener noreferrer', 'aria-label': `${name} 자세히 보기(새 창)` });
const researchLinks = (root) => {
  for (const [id, href, label] of [
    ['1656:943', PARTNERS.meso, '연세대학교 아동가족학회 MESO'],
    ['1656:946', PARTNERS.lab, '연세대학교 발달심리 연구실'],
  ]) {
    retag(node(root, id), 'a', outLink(href, label)).classList.add('research-link');
  }
};
// 리포트 예시 보기: 예시만 따로 보여 주는 화면이 아직 없다. 무료 체험으로 잇고 PR에 남은 일로 적었다.

const plain = (id, h, { secId, heading, label, mobile, tweak, extra = '' } = {}) => {
  const root = load(id);
  if (heading) retag(node(root, heading), 'h2');
  tweak?.(root);
  const attrs = secId ? ` id="${secId}"` : '';
  return `<section class="sec${extra}"${attrs}${label ? ` aria-label="${label}"` : ''}>
        ${art(root, h)}
        ${M[mobile]}
      </section>`;
};

// ---- 이용 방법(LP-07~09): 세 상태 화면을 겹쳐 두고, 항목을 누르면 그 상태로 바꾼다.
// 누를 영역은 상태마다 시안의 항목 자리(펼친 카드 593x221, 접힌 알약 588x97)에 둔다.
const accItems = ['이야기 속으로 빠져들어요', '큐돌이와 생각을 나눠요', '이야기 너머로 생각을 넓혀요'];
const accStates = [
  { id: '1656-969', title: '1656:973', boxes: [[246, 435.87, 1], [246, 686.24, 0], [246.03, 812.49, 0]] },
  { id: '1656-1004', title: '1656:1011', boxes: [[246.03, 434.67, 0], [246.89, 564.24, 1], [246.03, 812.49, 0]] },
  { id: '1656-1067', title: '1656:1075', boxes: [[246.03, 434.67, 0], [246.03, 560.62, 0], [245.65, 688.16, 1]] },
];
const accHtml = accStates
  .map((s, i) => {
    const root = load(s.id);
    retag(node(root, s.title), 'h2');
    const buttons = s.boxes
      .map(([x, y, open], k) => {
        const [w, hh] = open ? [593.15, 220.83] : [588, 97.2];
        return `<button type="button" class="acc-hit" data-acc-item="${k}" aria-expanded="${open ? 'true' : 'false'}" style="left:${x}px;top:${y}px;width:${w}px;height:${hh}px">${accItems[k]}</button>`;
      })
      .join('');
    return `<div class="acc-state" data-acc-state="${i}"${i === 0 ? '' : ' hidden'}>${root.outerHTML}${buttons}</div>`;
  })
  .join('');
const how = `<section class="sec" id="how" aria-label="이용 방법">
        <div class="art fig" style="--h:1080px" data-acc>${accHtml}${autoToggle('acc')}</div>
        ${M.how}
      </section>`;

// ---- 시작하기(LP-13)
const cta = load('1656-1352');
retag(node(cta, '1656:1355'), 'h2');
retag(node(cta, '1656:1358'), 'a', playerLink('start'));
const ctaSec = `<section class="sec sec--purple" id="start" aria-label="무료 체험 시작">
        <div class="art fig" style="--h:1080px">${cta.outerHTML}<p class="cta-status" data-cta-status aria-live="polite"></p></div>
        ${M.start}
      </section>`;

// ---- 자주 묻는 질문(LP-14): 머리말은 시안 좌표, 목록은 열고 닫을 수 있게 흐름 배치로 다시 짠다.
const faqRoot = load('1656-1361');
const faqTitle = retag(node(faqRoot, '1656:1362'), 'h2');
const faqSub = node(faqRoot, '1656:1364');
const chevron = '<span class="faq-chev" aria-hidden="true"><img alt="" src="/assets/figma/lp14/a5e09.svg"></span>';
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

// ---- 함께하기(LP-15): 카드 두 장과 아래 '함께하기' 버튼 모두 협업 문의로 잇는다.
const together = load('1656-1384');
retag(node(together, '1656:1387'), 'h2');
retag(node(together, '1656:1385'), 'a', partnerLink('together'));
retag(node(together, '1656:1392'), 'a', partnerLink('together-school'));
retag(node(together, '1656:1397'), 'a', partnerLink('together-publisher'));
const togetherSec = `<section class="sec" id="together" aria-label="함께하기">
        ${art(together, 1080)}
        ${M.together}
      </section>`;

// ---- 바닥글(LP-16)
const foot = load('1656-1404');
node(foot, '1656:1406').innerHTML =
  '<a href="#about">Q-story 소개</a>   <a href="#how">이용방법</a>   <a href="#together">함께하기</a>   <a href="#faq">FAQ</a>';
node(foot, '1656:1408').innerHTML = '<a href="mailto:qstoryai@gmail.com" data-email>qstoryai@gmail.com</a>';
node(foot, '1656:1411').innerHTML = '전화번호: <a href="tel:010-7543-6779">010-7543-6779</a>';
retag(node(foot, '1656:1414'), 'button', { type: 'button', 'data-legal': 'privacy' });
retag(node(foot, '1656:1415'), 'button', { type: 'button', 'data-legal': 'terms' });
node(foot, '1656:1412').innerHTML = '© <span data-year>2026</span> Q-Story. All rights reserved.';
for (const id of ['1656:1405', '1656:1407', '1656:1410']) retag(node(foot, id), 'h2');
node(foot, '1656:1417').querySelector('img')?.setAttribute('alt', 'Q-Story');
const legalNote = document.createElement('p');
legalNote.className = 'footer-legal-note';
legalNote.setAttribute('data-legal-note', '');
legalNote.setAttribute('aria-live', 'polite');
foot.appendChild(legalNote);
const footer = `<footer class="site-footer sec--purple">
      ${art(foot, 691)}
      ${M.footer}
    </footer>`;

// LP-11 카드 속 리포트 화면은 작은 글자가 많은 예시 화면이다. 화면 낭독기는 한 장의 그림처럼 이름만 읽게 한다.
const reportScreens = (root) =>
  [
    ['2469:867', '리포트의 아이의 독서 여정 대화 화면'],
    ['2463:912', '리포트의 큐돌이가 발견한 아이의 생각 화면'],
    ['2463:889', '리포트의 오늘 아이와 나눠볼 이야기 화면'],
  ].forEach(([id, label]) => {
    const el = node(root, id);
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', label);
  });

const sections = [
  hero,
  plain('1656-856', 1080, { secId: 'about', heading: '1656:859', label: '부모의 마음', mobile: 'about' }),
  plain('1656-874', 1080, { heading: '1656:937', label: 'Q-Story의 독서', mobile: 'compare' }),
  plain('1656-938', 1080, { secId: 'research', heading: '1656:965', label: '연구 기반 설계', mobile: 'research', tweak: researchLinks }),
  how,
  plain('1656-1123', 1080, { heading: '1656:1126', label: '교육적 지향점', mobile: 'think' }),
  plain('2461-865', 1080, { heading: '2461:870', label: '리포트', mobile: 'report', tweak: reportScreens }),
  plain('1656-1293', 1080, { heading: '1656:1299', label: 'Q-Story가 주는 시간', mobile: 'benefit' }),
  ctaSec,
  faqSec,
  togetherSec,
].join('\n\n      ');

// 머리글(로고) 밖의 그림은 모두 지연 로딩한다. 첫 화면 그림은 preload로 먼저 받는다.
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
    <link rel="preload" href="/assets/figma/lp-ad01/81582b7a73c0944e.svg" as="image" type="image/svg+xml" media="(min-width: 768px)" fetchpriority="high" />
    <link rel="preload" href="/assets/mobile/hero.webp" as="image" type="image/webp" media="(max-width: 767px)" imagesrcset="${mobileSrcset('hero')}" imagesizes="${mobileHeroSizes}" fetchpriority="high" />
    <link rel="preload" href="/src/generated/round-bold.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="/src/generated/round-extrabold.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="/src/home.css" />
    <link rel="stylesheet" href="/src/mobile.css" />
    <script>
      // 시안(1920px)을 화면 폭에 맞춘다. 첫 화면이 튀지 않게 그리기 전에 정한다.
      document.documentElement.style.setProperty('--z', String(window.innerWidth < 768 ? 1 : window.innerWidth / 1920));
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
fs.copyFileSync(path.join(outDir, 'figma.css'), path.join(landingDir, 'src/figma-home.css'));
console.log('index.html', html.length);
