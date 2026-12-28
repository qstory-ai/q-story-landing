import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { test } from 'node:test';

const root = new URL('../', import.meta.url);
const html = await readFile(new URL('index.html', root), 'utf8');
const partnerHtml = await readFile(new URL('partner.html', root), 'utf8');
const main = await readFile(new URL('src/main.js', root), 'utf8');
const tracking = await readFile(new URL('src/tracking.js', root), 'utf8');
const partnerJs = await readFile(new URL('src/partner.js', root), 'utf8');
const landingCss = await readFile(new URL('src/landing.css', root), 'utf8');
const homeCss = await readFile(new URL('src/home.css', root), 'utf8');
const mobileCss = await readFile(new URL('src/mobile.css', root), 'utf8');
const partnerCss = await readFile(new URL('src/partner.css', root), 'utf8');
const exampleEnv = await readFile(new URL('.env.example', root), 'utf8');
const viteConfig = await readFile(new URL('vite.config.js', root), 'utf8');
const script = `${main}\n${tracking}`;

test('Figma 시안 순서대로 첫 화면부터 바닥글까지 구역을 둔다', () => {
  const ids = ['top', 'about', 'how', 'start', 'faq', 'together'];
  const positions = ids.map((id) => html.indexOf(`id="${id}"`));
  positions.forEach((position, index) => assert.ok(position > 0, `${ids[index]} 구역이 있어야 한다`));
  positions.slice(1).forEach((position, index) => assert.ok(position > positions[index], '시안 순서'));
  assert.match(html, /<footer class="site-footer sec--purple">/);
  assert.equal((html.match(/<section /g) ?? []).length, 11, 'Figma 1656:631 LP-01~16을 묶은 구역 11개');
  [/아이의 질문으로/, /AI가 답을 알려주는 시대,/, /대화하는 동화/, /리포트에서 아이의 생각을 발견해요/,
    /자주 묻는 질문/, /Q-Story와 함께할 교육·콘텐츠 파트너를 찾습니다\./, /이야기 너머로 생각을 넓혀요/].forEach((copy) => assert.match(html, copy));
});

test('무료 체험 CTA는 웹앱의 《나 대신 좀 자 줘!》 읽기 전 활동으로, 세션·유입 정보를 붙여 연결된다', () => {
  const ctaCount = (html.match(/data-player-link/g) ?? []).length;
  assert.ok(ctaCount >= 4, '머리글·메뉴·첫 화면·시작 구역마다 체험 CTA가 있어야 한다');
  const located = html.match(/data-player-link(?:="")? data-cta-location=/g) ?? [];
  assert.equal(located.length, ctaCount);
  assert.match(script, /TRIAL_PATH = '\/stories\/SLEEP\/before'/);
  assert.doesNotMatch(script, /VITE_PLAYER_URL/);
  assert.match(script, /new URL\(value\)/);
  assert.match(script, /VITE_ANALYTICS_URL/);
  assert.match(script, /session_id/);
  assert.match(script, /landing_view/);
  assert.match(script, /landing_cta_click/);
  assert.match(script, /traffic_type/);
  assert.match(script, /VITE_LANDING_RELEASE/);
  assert.match(script, /utm_medium/);
  assert.match(script, /utm_campaign/);
  assert.match(script, /utm_content/);
  assert.match(script, /url\.searchParams\.set\('traffic_type'/);
  assert.doesNotMatch(exampleEnv, /VITE_PLAYER_URL/);
});

test('로그인/회원가입은 웹앱 /login, 협업하기는 /partner 문의 화면으로 간다', () => {
  assert.match(html, /data-app-login[^>]*href="https:\/\/demo\.qstory\.ai\.kr\/login"/);
  assert.match(html, /class="[^"]*header-login"[^>]*data-app-login(?:="")? data-cta-location="header-login"/);
  assert.match(html, /class="menu-login" data-app-login data-cta-location="menu-login"/);
  assert.match(tracking, /\$\{appUrl\}\/login/);
  assert.match(html, /href="\/partner" data-partner-link/);
  assert.match(viteConfig, /partner: 'partner\.html'/);
  assert.match(exampleEnv, /VITE_APP_URL=https:\/\/demo\.qstory\.ai\.kr/);
});

test('협업 문의 폼은 시안 항목을 받고 데모 프록시의 partnership-inquiries로 보낸다', () => {
  ['name="role"', 'value="ORGANIZATION"', 'value="PUBLISHER"', 'value="OTHER"', 'name="name"', 'name="affiliation"',
    'name="jobTitle"', 'name="phone"', 'name="email"', 'name="message"', 'name="consent"'].forEach((field) =>
    assert.ok(partnerHtml.includes(field), field));
  assert.match(partnerHtml, /협업 문의가 접수되었어요/);
  assert.match(partnerHtml, /문의 전송 중 문제가 발생했어요</);
  assert.match(partnerHtml, /<!-- figma-header -->\s*<header/, '협업 문의 화면도 랜딩과 같은 머리글');
  assert.match(partnerHtml, /href="\/#together" aria-current="page"/);
  assert.match(partnerHtml, /maxlength="1000"/);
  assert.match(partnerHtml, /수집일로부터 1년/);
  assert.match(tracking, /\/api\/qstory\/v1\/partnership-inquiries/);
  assert.match(partnerJs, /privacyConsent/);
  assert.match(partnerJs, /method: 'POST'/);
});

test('바닥글 문의 메일은 mailto 링크로 보인다', () => {
  assert.match(html, /<a[^>]*href="mailto:qstoryai@gmail\.com"[^>]*data-email[^>]*>qstoryai@gmail\.com<\/a>/);
});

test('대표 QR 주소를 랜딩 홈으로 임시 리다이렉트한다', async () => {
  const vercelConfig = JSON.parse(await readFile(new URL('vercel.json', root), 'utf8'));
  assert.deepEqual(vercelConfig.redirects.filter((rule) => rule.source === '/qr'), [
    {
      source: '/qr',
      destination: '/?utm_source=qr&utm_medium=offline&utm_campaign=qr-main',
      permanent: false,
    },
  ]);
});

test('qstory.ai.kr/winter는 앱의 겨울 사전신청 화면으로 임시 리다이렉트한다', async () => {
  // 홍보물에 랜딩 주소(qstory.ai.kr/winter)를 써도 404가 나지 않게 한다. utm 같은 쿼리는 Vercel이 그대로 넘긴다.
  const vercelConfig = JSON.parse(await readFile(new URL('vercel.json', root), 'utf8'));
  assert.deepEqual(vercelConfig.redirects.filter((rule) => rule.source === '/winter'), [
    { source: '/winter', destination: 'https://demo.qstory.ai.kr/winter', permanent: false },
  ]);
});

test('시안 에셋은 모두 로컬 파일이고 글꼴은 나눔스퀘어라운드·나눔고딕이다', async () => {
  assert.doesNotMatch(html, /figma\.com\/api\/mcp\/asset/);
  const srcs = [...new Set([...html.matchAll(/src="(\/assets\/figma\/[^"]+)"/g)].map((m) => m[1]))];
  assert.ok(srcs.length > 40, '시안 에셋을 쓴다');
  for (const src of srcs) {
    const info = await stat(new URL(`public${src}`, root));
    assert.ok(info.size > 0, `${src}가 비어 있지 않아야 한다`);
  }
  const fontBuild = await readFile(new URL('scripts/build-fonts.mjs', root), 'utf8');
  assert.match(fontBuild, /QStory Round/);
  assert.match(fontBuild, /NanumSquareRound/);
  assert.match(landingCss, /generated\/fonts\.css/);
  assert.match(await readFile(new URL('src/figma.css', root), 'utf8'), /QStory Gothic/);
  assert.doesNotMatch(html, /fonts\.googleapis\.com/);
  assert.doesNotMatch(html, /pretendard/i);
});

test('옛 문구(음성 90일 보관·아이 이름으로 초대·1차 베타 범위)를 쓰지 않는다', () => {
  assert.doesNotMatch(html, /음성[^<]{0,40}90일|90일간 보관/);
  assert.doesNotMatch(html, /아이 이름으로 초대/);
  assert.doesNotMatch(html, /동화의 다음 장면이 달라져요/);
  assert.doesNotMatch(html, /privacy\.html/);
});

test('개인정보처리방침·이용약관은 공개 주소 대신 문의 메일로 안내한다', () => {
  assert.match(html, /data-legal="privacy"/);
  assert.match(main, /으로 요청해 주시면 보내 드려요/);
});

test('접근성 기본 구조를 제공한다', () => {
  for (const page of [html, partnerHtml]) {
    assert.match(page, /lang="ko"/);
    assert.match(page, /class="skip-link"/);
    assert.match(page, /aria-live="polite"/);
    assert.doesNotMatch(page, /<img(?![^>]*\balt=)[^>]*>/);
  }
  assert.match(main, /aria-current/);
  // 데스크톱 무대와 모바일 화면에 하나씩 있고, 보이는 쪽만 남는다(나머지는 display: none).
  assert.equal((html.match(/<h1[ >]/g) ?? []).length, 2, '제목(h1)은 화면마다 하나');
  assert.equal((html.match(/<h1 class="m-title/g) ?? []).length, 1);
  assert.match(html, /<button[^>]*aria-controls="site-menu"[^>]*data-menu-button/);
});

test('Google Analytics는 광고 기능을 끄고 경로·utm만 보낸다', async () => {
  const ga = await readFile(new URL('src/ga.js', root), 'utf8');
  assert.match(ga, /G-7PH6EEGDR3/);
  assert.match(ga, /allow_google_signals: false/);
  assert.match(ga, /allow_ad_personalization_signals: false/);
  assert.match(ga, /ad_storage: 'denied'/);
  assert.match(ga, /send_page_view: false/);
  assert.match(ga, /'qstory\.ai\.kr', 'demo\.qstory\.ai\.kr'/);
  assert.match(tracking, /initGoogleAnalytics/);
  assert.match(tracking, /trackGaEvent\('cta_click'/);

  const { gaPageLocation, gaReferrer, scrubGaHit } = await import(new URL('src/ga.js', root).href);
  assert.equal(
    gaPageLocation('https://qstory.ai.kr/?utm_source=qr&utm_medium=offline&utm_campaign=qr-main&session_id=abc'),
    'https://qstory.ai.kr/?utm_source=qr&utm_medium=offline&utm_campaign=qr-main',
  );
  assert.equal(gaReferrer('https://search.example/q?x=secret'), 'https://search.example/');
  const collect = 'https://region1.google-analytics.com/g/collect?v=2';
  assert.equal(scrubGaHit(`${collect}&en=page_view&dl=https%3A%2F%2Fqstory.ai.kr%2F%23faq`, null), null);
  assert.equal(scrubGaHit(`${collect}&en=click`, null), null);
  const kept = scrubGaHit(`${collect}&en=page_view&ep.qs_surface=landing&dl=${encodeURIComponent('https://qstory.ai.kr/?session_id=abc&utm_source=qr')}`, null);
  assert.equal(new URL(kept.url).searchParams.get('dl'), 'https://qstory.ai.kr/?utm_source=qr');
});

test('자체 통계는 살아 있는 데모 프록시로 보내고 예전 Edge Function 주소는 쓰지 않는다', () => {
  assert.match(tracking, /https:\/\/demo\.qstory\.ai\.kr\/api\/qstory\/v1\/beta-events/);
  assert.match(tracking, /LEGACY_ANALYTICS_PATH/);
  assert.match(exampleEnv, /VITE_ANALYTICS_URL=https:\/\/demo\.qstory\.ai\.kr\/api\/qstory\/v1\/beta-events/);
});

test('첫 화면은 광고 두 장(AD-01·AD-02)과 시안 세 장을 점으로 넘기고, 움직임 줄이기면 자동 넘김을 끈다', () => {
  assert.equal((html.match(/data-slide=/g) ?? []).length, 5);
  assert.equal((html.match(/data-m-slide=/g) ?? []).length, 5, '모바일도 다섯 장');
  assert.equal((html.match(/data-dot=/g) ?? []).length, 10, '데스크톱·모바일 점 다섯 개씩');
  // AD-01 '가입하기'와 AD-02 사전 신청 모두 웹앱 회원가입으로 간다. 사전 신청 화면(CAMP-01)은 신청을 연 뒤 붙인다.
  assert.match(html, /href="https:\/\/demo\.qstory\.ai\.kr\/signup"[^>]*data-cta-location="hero-ad-signup"/);
  assert.match(html, /href="https:\/\/demo\.qstory\.ai\.kr\/winter" data-app-winter="" data-cta-location="hero-ad-camp"/);
  // 겨울 배너 수정안(3443:12239)은 흰 바탕이다.
  assert.match(main, /HERO_BG = \['#ffffff', '#ffffff', '#7550d3', '#ff6685', '#7bd9a6'\]/);
  assert.match(html, /data-carousel/);
  assert.match(main, /setTimeout/);
  // 모바일에서는 데스크톱 무대(.hero-art)가 숨겨져 있어서, 거기에 자동 넘김을 걸면 넘어가지 않는다(QA 12-02).
  assert.match(main, /autoplay\(carousel, /);
  assert.match(main, /touchend/);
  assert.match(main, /prefers-reduced-motion: reduce/);
  assert.match(main, /toggleAttribute\('inert'/);
  assert.match(landingCss, /prefers-reduced-motion: reduce/);
});

test('POINT 1 항목은 버튼으로 시안의 세 상태를 오가고, 자주 묻는 질문은 하나만 열린다', () => {
  assert.equal((html.match(/data-acc-state=/g) ?? []).length, 3);
  assert.equal((html.match(/data-acc-state="\d" hidden/g) ?? []).length, 2, '처음엔 첫 상태만 보인다');
  assert.match(html, /<button[^>]*data-acc-item="0"[^>]*aria-expanded="true"/);
  // 모바일도 같은 세 항목을 버튼으로 펼치고, 펼친 항목의 태블릿 그림만 보인다.
  assert.equal((html.match(/data-m-acc-item=/g) ?? []).length, 3);
  assert.match(html, /data-m-acc-item="0" aria-expanded="true"/);
  assert.equal((html.match(/class="m-card-body" id="m-how-\d" hidden/g) ?? []).length, 2);
  assert.equal((html.match(/data-m-acc-shot=/g) ?? []).length, 3);
  assert.match(main, /autoplay\(how, /);
  assert.equal((html.match(/<details class="faq-item/g) ?? []).length, 8);
  assert.equal((html.match(/<details class="m-faq-item/g) ?? []).length, 8, '모바일 목록도 같은 8개');
  assert.equal((html.match(/<details[^>]* open>/g) ?? []).length, 1, '데스크톱 첫 답변은 열고 모바일 시안은 질문 목록부터 보여 준다');
  assert.match(main, /details\[open\]/);
  assert.equal((main.match(/setTimeout\(/g) ?? []).length, 1, '자동 넘김은 autoplay 하나로 돈다');
  assert.equal((main.match(/autoplay\(/g) ?? []).length, 3, '정의 하나와 첫 화면·POINT 1 호출');
});

test('자동 넘김에는 정지/재생 버튼이 있고, 누르면 aria-pressed로 상태를 알린다', () => {
  assert.equal((html.match(/<button[^>]*data-auto-toggle[^>]*aria-pressed="false"[^>]*aria-label="자동 넘김 멈추기"/g) ?? []).length, 4, '첫 화면 데스크톱·모바일, POINT 1 데스크톱·모바일');
  assert.match(main, /setAttribute\('aria-pressed', String\(userPaused\)\)/);
  assert.match(main, /if \(userPaused \|\|/);
  assert.match(main, /toggle\.hidden = true/, '움직임 줄이기면 버튼도 숨긴다');
});

test('모바일(767px 이하)은 데스크톱 무대를 숨기고 세로 흐름 화면을 보여 준다', () => {
  assert.match(mobileCss, /@media \(max-width: 767px\) {\s*\.art,\s*\.header-bar {\s*display: none;/);
  assert.match(mobileCss, /@media \(min-width: 768px\) {\s*\.m {\s*display: none !important;/);
  const blocks = html.match(/<div class="m[ "]/g) ?? [];
  assert.equal(blocks.length, 14, '머리글 + 메뉴 + 구역 11개 + 바닥글');
  assert.match(html, /<button type="button" class="m-menu-button"[^>]*aria-controls="site-menu"[^>]*data-menu-button/);
  assert.match(tracking, /querySelectorAll\('\[data-menu-button\]'\)/);
  const spacing = [...mobileCss.matchAll(/--sp-\d+:\s*(\d+)px/g)].map((m) => Number(m[1]));
  assert.ok(spacing.length >= 8 && spacing.every((v) => v % 4 === 0), '여백 토큰은 4의 배수');
  // 390px 모바일 시안은 15px·22px·35px 등 별도 여백을 사용한다.
});

test('그림은 WebP와 지연 로딩으로 받는다', async () => {
  assert.doesNotMatch(html, /\/assets\/(figma|mobile)\/[^"]*\.(png|jpe?g)"/i, 'png·jpg 대신 webp');
  const body = html.slice(html.indexOf('<main'));
  const imgs = body.match(/<img[^>]*>/g) ?? [];
  assert.ok(imgs.length > 40);
  imgs.forEach((tag) => assert.match(tag, /loading="(?:lazy|eager)" decoding="async"/, tag.slice(0, 80)));
  const eager = imgs.filter((tag) => tag.includes('loading="eager"'));
  assert.equal(eager.length, 1, '첫 화면의 주 이미지만 먼저 받는다');
  assert.match(eager[0], /fetchpriority="high"/);
  imgs.forEach((tag) => assert.equal((tag.match(/\sloading=/g) ?? []).length, 1, tag.slice(0, 80)));
  // 모바일 그림은 768px 이상에서 빈 GIF를 고르게 해 데스크톱에서 받지 않는다.
  const mobileImgs = body.match(/<img[^>]*src="\/assets\/mobile\/[^>]*>/g) ?? [];
  assert.equal(mobileImgs.length, 5, '두 번째 모바일 히어로는 원본 소품과 HTML 말풍선으로 구성한다');
  assert.equal((body.match(/<picture><source media="\(min-width: 768px\)" srcset="data:image\/gif;base64,/g) ?? []).length, (body.match(/<picture>/g) ?? []).length);
  assert.match(html, /rel="preload" href="\/assets\/figma\/lp-ad01\/81582b7a73c0944e\.svg"[^>]*media="\(min-width: 768px\)"/);
  assert.match(html, /rel="preload" href="\/assets\/mobile\/hero\.webp"[^>]*media="\(max-width: 767px\)"/);
  for (const name of ['hero', 'hero-2', 'hero-3', 'how', 'how-2', 'how-3']) {
    assert.ok((await stat(new URL(`public/assets/mobile/${name}.webp`, root))).size > 0);
  }
});

test('글씨는 데스크톱·모바일 시안의 타이포그래피 단계를 쓴다', async () => {
  const figmaCss = await readFile(new URL('src/figma.css', root), 'utf8');
  const allowed = new Set(['48', '36', '30', '29', '27', '25', '24', '22', '20', '18', '17', '16', '15', '14', '13', '12', '0']);
  const sizes = [...`${figmaCss}
${landingCss}
${mobileCss}
${partnerCss}`.matchAll(/font-size:\s*(\d+)px/g)].map((m) => m[1]);
  assert.ok(sizes.length > 100);
  // 12px 미만은 태블릿 목업 화면 속 글자라(convert.mjs TYPE_SCALE 주석) 단계 검사에서 뺀다.
  sizes.forEach((size) => assert.ok(allowed.has(size) || Number(size) < 12, `${size}px는 디자인시스템 단계가 아니다`));
});

test('구역은 1920px 무대(LP 시안 폭)를 화면 폭에 맞춰 zoom으로 맞추고, 무대 밖 도형은 잘라 낸다', () => {
  assert.match(homeCss, /width: 1920px;/);
  assert.match(homeCss, /zoom: var\(--z\);/);
  assert.match(homeCss, /overflow-y: clip;/);
  assert.match(homeCss, /html {[^}]*overflow-x: clip;/);
  assert.match(html, /href="\/src\/home\.css"/);
  assert.match(html, /innerWidth \/ 1920/, '첫 그리기 전에 배율을 정한다');
  assert.match(main, /wireZoom\(\{ mobileWidth: 768, maxZoom: Infinity, scale: 1, stage: 1920 \}\)/);
  assert.match(tracking, /Math\.min\(maxZoom, \(width \* scale\) \/ stage\)/);
  assert.match(tracking, /stage = 1440/, '협업 문의 화면은 예전 1440px 무대 그대로');
  assert.match(tracking, /document\.documentElement\.clientWidth/);
});

test('머리글 메뉴는 시안 Drawer(1656:1810)로 열고, 닫기 버튼·바깥 누르기·Esc로 닫는다', () => {
  assert.match(html, /<div class="site-menu" id="site-menu" hidden data-menu>/);
  assert.match(html, /class="menu-dim" data-menu-close/);
  assert.match(html, /<button[^>]*aria-label="메뉴 닫기"[^>]*data-menu-close/);
  assert.match(html, /class="[^"]*menu-signup"[^>]*data-cta-location="menu-signup"/);
  assert.match(html, /href="https:\/\/demo\.qstory\.ai\.kr\/signup"[^>]*data-app-signup/);
  assert.match(tracking, /signupUrl = `\$\{appUrl\}\/signup`/);
  assert.match(html, /data-player-link(?:="")? data-cta-location="menu"/);
  ['#top', '#about', '#how', '#faq', '#together', '/partner'].forEach((href) =>
    assert.match(html.slice(html.indexOf('id="site-menu"')), new RegExp(`href="${href}"`)));
  assert.match(tracking, /\[data-menu-close\]/);
  assert.match(homeCss, /\.drawer {/);
});

test('움직임은 화면에 들어올 때 한 번만 돌고, 움직임 줄이기면 아무것도 숨기지 않는다', async () => {
  const motion = await readFile(new URL('src/motion.js', root), 'utf8');
  assert.match(main, /import \{ wireMotion \} from '\.\/motion\.js';/);
  assert.match(main, /^wireMotion\(\);/m);
  // 움직임 줄이기, IntersectionObserver·element.animate가 없으면 바로 끝낸다(.rv를 붙이지 않아 처음부터 다 보인다).
  assert.match(motion, /prefers-reduced-motion: reduce/);
  assert.match(motion, /if \(reduced \|\| !supported\) return;/);
  // 나타나는 순간 .rv를 떼고, 움직임은 fill: 'backwards'라 끝나면 흔적이 없다.
  assert.match(motion, /classList\.remove\('rv'\)/);
  assert.match(motion, /fill: 'backwards'/);
  assert.match(motion, /observer\.unobserve\(el\)/);
  // POINT 1은 자체 움직임이 있어 더하지 않는다.
  assert.match(motion, /\[data-acc\]/);
  assert.match(landingCss, /\.rv {\s*opacity: 0;/);
  assert.match(landingCss, /@media print {\s*\.rv {\s*opacity: 1 !important;/);
  assert.match(landingCss, /\.float\.is-paused {\s*animation-play-state: paused;/);
  assert.match(landingCss, /@media \(prefers-reduced-motion: reduce\) {\s*\.float {\s*animation: none;/);
});

test('안내 화면(둘러보기·고객 후기·멤버십·웹앱)은 각자 HTML로 빌드되고 같은 머리글을 쓴다', async () => {
  const pages = ['browse', 'reviews', 'membership', 'app'];
  for (const name of pages) {
    const page = await readFile(new URL(`${name}.html`, root), 'utf8');
    assert.match(viteConfig, new RegExp(`${name}: '${name}\.html'`), `${name}는 빌드 입력`);
    assert.match(page, /lang="ko"/);
    assert.match(page, /class="skip-link"/);
    assert.match(page, /<!-- figma-header -->\s*<header class="pg-header">/);
    assert.match(page, /<button[^>]*aria-controls="site-menu"[^>]*data-menu-button/);
    assert.match(page, new RegExp(`data-page="${name}"`));
    assert.match(page, /src="\/src\/pages\.js"/);
    assert.equal((page.match(/<h1[ >]/g) ?? []).length, 1);
    assert.doesNotMatch(page, /figma\.com\/api\/mcp\/asset/);
    assert.doesNotMatch(page, /<img(?![^>]*\balt=)[^>]*>/);
    for (const [, src] of page.matchAll(/src="(\/assets\/[^"]+)"/g)) {
      assert.ok((await stat(new URL(`public${src}`, root))).size > 0, src);
    }
  }
  assert.match(partnerHtml, /<header class="pg-header">/, '협업 문의도 같은 머리글');
  const fontBuild = await readFile(new URL('scripts/build-fonts.mjs', root), 'utf8');
  pages.forEach((name) => assert.match(fontBuild, new RegExp(`'${name}\.html'`), '글꼴 부분 집합에 새 화면 글자를 넣는다'));
});

test('멤버십은 지금 무료라 가격과 결제 링크 없이 무료 시작 버튼만 둔다', async () => {
  const page = await readFile(new URL('membership.html', root), 'utf8');
  assert.doesNotMatch(page, /checkout|9,900|결제/);
  assert.match(page, /지금은 무료로 모든 동화를 이용할 수 있어요/);
  assert.match(page, /data-app-login data-cta-location="membership-start"/);
  assert.match(page, /data-player-link data-cta-location="membership-free"/);
  const pagesJs = await readFile(new URL('src/pages.js', root), 'utf8');
  assert.match(pagesJs, /\$\{appUrl\}\$\{link\.dataset\.appPath\}/);
  assert.match(pagesJs, /landing_cta_click/);
});

test('둘러보기 분류 탭은 aria-pressed로 고른 탭을 알린다', async () => {
  const page = await readFile(new URL('browse.html', root), 'utf8');
  assert.equal((page.match(/data-filter="/g) ?? []).length, 4);
  assert.equal((page.match(/aria-pressed="true"/g) ?? []).length, 1);
  assert.match(page, /aria-live="polite" data-filter-status/);
});

test('메인 전체 메뉴는 기존 6개 항목만 둔다', async () => {
  const page = await readFile(new URL('index.html', root), 'utf8');
  const drawer = page.match(/<nav class="n-1656-1825" aria-label="전체 메뉴">([\s\S]*?)<\/nav>/)[1];
  const labels = [...drawer.matchAll(/<p class="n-1656-18\d+">([^<]+)<\/p>/g)].map((m) => m[1]);
  assert.deepEqual(labels, ['홈', 'Q-Story 소개', '이용방법', '자주 묻는 질문', '함께하기', '고객 문의']);
  for (const location of ['menu-browse', 'menu-reviews', 'menu-membership', 'menu-app']) {
    assert.doesNotMatch(page, new RegExp(`data-cta-location="${location}"`), `${location} 링크는 메인 메뉴에 두지 않는다`);
  }
});

test('로그인·회원가입·앱 안쪽 링크도 통계 세션과 utm을 넘긴다(가입 유입 경로)', async () => {
  const pages = await readFile(new URL('src/pages.js', root), 'utf8');
  assert.match(tracking, /link\.href = appLinkForSession\(loginUrl, link\.dataset\.entryFrom \?\? null\)/);
  assert.match(tracking, /link\.href = appLinkForSession\(signupUrl, link\.dataset\.entryFrom \?\? null\)/);
  assert.match(tracking, /link\.href = appLinkForSession\(winterUrl, link\.dataset\.entryFrom \?\? null\)/);
  assert.match(pages, /appLinkForSession\(`\$\{appUrl\}\$\{link\.dataset\.appPath\}`\)/);
  assert.match(tracking, /function appLinkForSession[\s\S]*session_id[\s\S]*traffic_type[\s\S]*acquisitionMetadata/);
});

test('겨울 사전 신청 버튼은 사전신청 경로(from)를 앱으로 넘긴다', () => {
  // 데스크톱·모바일 AD-02 사전 신청 버튼 둘 다 landing으로 표시한다.
  assert.equal(html.match(/data-cta-location="hero-ad-camp(-mobile)?" data-entry-from="landing"/g)?.length, 2);
  // 랜딩에 들어온 경로(메일·앱 배너·완독 리포트)를 통계에 싣고, 앱 링크에는 그 경로를 버튼 값보다 먼저 붙인다.
  assert.match(tracking, /new Set\(\['email', 'home_banner', 'report', 'landing'\]\)/);
  assert.match(tracking, /entry_from: entryFrom/);
  assert.match(tracking, /const from = entryFrom \?\? linkEntryFrom;[\s\S]*!url\.searchParams\.has\('from'\)/);
});

test('겨울 사전신청 버튼은 한국 시간 12월 28일 0시부터 저절로 열린다', async () => {
  const { WINTER_PREREG_OPENS_AT, isWinterPreregOpen, applyWinterPreregState } = await import('../src/winter-prereg.js');
  assert.equal(new Date(WINTER_PREREG_OPENS_AT).toISOString(), '2026-12-27T15:00:00.000Z');
  assert.equal(isWinterPreregOpen(Date.parse('2026-12-27T23:59:59+09:00'), ''), false, '열리기 1초 전');
  assert.equal(isWinterPreregOpen(Date.parse('2026-12-28T00:00:00+09:00'), ''), true, '여는 순간');
  assert.equal(isWinterPreregOpen(Date.parse('2027-01-02T12:00:00+09:00'), '?utm_source=x'), true);
  assert.equal(isWinterPreregOpen(Date.parse('2026-12-23T12:00:00+09:00'), '?prereg=1'), true, '미리 보기');
  assert.equal(isWinterPreregOpen(Date.parse('2026-12-23T12:00:00+09:00'), '?prereg=0'), false);
  const { WINTER_PREREG_CLOSES_AT, winterPreregPhase } = await import('../src/winter-prereg.js');
  assert.equal(new Date(WINTER_PREREG_CLOSES_AT).toISOString(), '2027-01-03T15:00:00.000Z');
  assert.equal(winterPreregPhase(Date.parse('2027-01-03T23:59:59+09:00'), ''), 'open', '마감 1초 전');
  assert.equal(winterPreregPhase(Date.parse('2027-01-04T00:00:00+09:00'), ''), 'closed', '마감 순간');
  assert.equal(winterPreregPhase(Date.parse('2027-01-04T00:00:00+09:00'), '?prereg=1'), 'closed', '마감 뒤에는 미리 보기로도 열리지 않음');
  assert.equal(isWinterPreregOpen(Date.parse('2027-01-05T12:00:00+09:00'), ''), false);
  assert.equal(winterPreregPhase(Date.parse('2026-12-23T12:00:00+09:00'), '?prereg=closed'), 'closed', '마감 미리 보기');
  assert.equal(winterPreregPhase(Date.parse('2026-12-23T12:00:00+09:00'), ''), 'soon');
  assert.match(main, /applyWinterPreregState\(carousel\);/);

  // 데스크톱·모바일 모두 신청 버튼과 안내 버튼이 짝으로 있고, 열기 전에는 안내 버튼만 보인다(시안 2941:3418).
  const { JSDOM } = await import('jsdom');
  const doc = new JSDOM(html).window.document;
  const ctas = doc.querySelectorAll('[data-prereg-cta]');
  // 사전 신청 버튼은 가입 화면이 아니라 앱 /winter 신청 화면으로 간다. 경로 통계는 from=landing.
  ctas.forEach((el) => {
    assert.equal(el.getAttribute('href'), 'https://demo.qstory.ai.kr/winter');
    assert.ok(el.hasAttribute('data-app-winter'));
    assert.ok(!el.hasAttribute('data-app-signup'));
    assert.equal(el.dataset.entryFrom, 'landing');
  });
  const soons = doc.querySelectorAll('[data-prereg-soon]');
  // 슬라이드 버튼 둘(데스크톱·모바일)과 머리글 띠 배너 하나. 띠는 짝이 되는 안내 버튼 없이 열리기 전과 마감 뒤에 숨는다.
  assert.equal(ctas.length, 3);
  const strip = doc.querySelector('.site-header > .winter-strip[data-prereg-cta]');
  assert.ok(strip, '머리글 맨 위 띠 배너');
  assert.equal(strip.dataset.ctaLocation, 'strip-banner');
  assert.match(strip.textContent, /1월 3일까지/);
  // 보라색 띠(시안 3518:12371): 두 상품의 정가와 할인가, 그리고 닫기 버튼. 닫으면 이 탭에서는 다시 안 뜬다.
  assert.match(strip.textContent, /기본형\s*정가 24,900원\s*할인가 19,900원/);
  assert.match(strip.textContent, /프리미엄\s*정가 59,900원\s*할인가 49,900원/);
  const stripClose = doc.querySelector('.site-header > .winter-strip-close[data-winter-strip-close]');
  assert.ok(stripClose?.hidden, '닫기 버튼은 띠가 보일 때만 main.js가 꺼낸다');
  assert.match(main, /sessionStorage\.setItem\(closeKey, '1'\)/);
  assert.match(main, /applyWinterPreregState\(header\)/);
  assert.match(main, /has-winter-strip/);
  assert.equal(soons.length, 2);
  soons.forEach((el) => assert.equal(el.textContent.trim(), '12/28일부터 사전 신청 가능'));
  applyWinterPreregState(doc, false);
  ctas.forEach((el) => assert.equal(el.hidden, true));
  soons.forEach((el) => assert.equal(el.hidden, false));
  applyWinterPreregState(doc, true);
  ctas.forEach((el) => assert.equal(el.hidden, false));
  soons.forEach((el) => assert.equal(el.hidden, true));
  // 1월 4일 0시부터는 신청 버튼을 숨기고 정식 구매 버튼을 보인다. 버튼은 앱 /winter로 가고 경로 통계는 from=landing.
  const closeds = doc.querySelectorAll('[data-prereg-closed]');
  assert.equal(closeds.length, 2);
  closeds.forEach((el) => {
    assert.match(el.textContent.trim(), /^그림책 모험대 구매하기/);
    assert.equal(el.tagName, 'A');
    assert.equal(el.getAttribute('href'), 'https://demo.qstory.ai.kr/winter');
    assert.ok(el.hasAttribute('data-app-winter'));
    assert.equal(el.dataset.entryFrom, 'landing');
  });
  const whens = doc.querySelectorAll('[data-prereg-when-closed]');
  assert.equal(whens.length, 2);
  applyWinterPreregState(doc, 'closed');
  ctas.forEach((el) => assert.equal(el.hidden, true));
  soons.forEach((el) => assert.equal(el.hidden, true));
  closeds.forEach((el) => assert.equal(el.hidden, false));
  whens.forEach((el) => assert.equal(el.textContent, '1월 4일부터 정식 판매'));
  // 마감 뒤 가격 박스는 두 상품의 정가(기본형 24,900원, 프리미엄 59,900원)만 보인다.
  const priceOpens = doc.querySelectorAll('[data-prereg-price-open]');
  const priceCloseds = doc.querySelectorAll('[data-prereg-price-closed]');
  assert.equal(priceOpens.length, 2);
  assert.equal(priceCloseds.length, 2);
  priceOpens.forEach((el) => assert.equal(el.hidden, true));
  priceCloseds.forEach((el) => {
    assert.equal(el.hidden, false);
    assert.match(el.textContent.replace(/\s+/g, ' ').trim(), /^기본형 ?24,900원 ?프리미엄 ?59,900원$/);
    assert.doesNotMatch(el.textContent, /19,900|49,900/);
  });
  applyWinterPreregState(doc, 'open');
  priceOpens.forEach((el) => assert.equal(el.hidden, false));
  priceCloseds.forEach((el) => assert.equal(el.hidden, true));
  closeds.forEach((el) => assert.equal(el.hidden, true));
  ctas.forEach((el) => assert.equal(el.hidden, false));
  whens.forEach((el) => assert.equal(el.textContent, '12.28 – 1.3 사전신청 무료', '다시 열면 원래 문구'));
  // 가격은 12-27 확정가(기본형 24,900원→19,900원, 프리미엄 59,900원→49,900원)와 배너 수정안 3443:12239를 따른다.
  // 할인 배지, 취소선 정가, 할인가 순서다. 취소선 정가는 화면 읽기에서 "정가"로 읽힌다.
  priceOpens.forEach((el) => {
    const t = el.textContent.replace(/\s+/g, ' ').trim();
    assert.match(t, /기본형 ?5,000원 할인 ?정가 24,900원 ?19,900원/);
    assert.match(t, /프리미엄 ?10,000원 할인 ?정가 59,900원 ?49,900원/);
  });
  assert.equal((doc.body.innerHTML.match(/24,900원/g) ?? []).length, 5, '띠 배너, 기본형 정가(신청 중·마감 뒤, 데스크톱·모바일)');
  assert.equal((doc.body.innerHTML.match(/59,900원/g) ?? []).length, 5, '띠 배너, 프리미엄 정가(신청 중·마감 뒤, 데스크톱·모바일)');
  assert.doesNotMatch(doc.body.innerHTML, /1[46],900원/);
  assert.doesNotMatch(doc.body.innerHTML, /5~7세/, '예전 나이 칩');
});

test('QA가 ?app=admin·qa·dev로 열면 앱 링크가 그 주소로 가고 운영 통계는 보내지 않는다', async () => {
  const { resolveAppTarget, APP_TARGETS } = await import(new URL('src/app-target.js', root).href);
  assert.deepEqual(APP_TARGETS, { dev: 'https://dev.qstory.ai.kr', admin: 'https://admin.qstory.ai.kr', qa: 'https://qa.qstory.ai.kr' });
  assert.equal(resolveAppTarget('https://qstory.ai.kr/?app=dev', null), 'dev');
  assert.equal(resolveAppTarget('https://qstory.ai.kr/?app=admin', null), 'admin');
  assert.equal(resolveAppTarget('https://qstory.ai.kr/?app=qa', 'admin'), 'qa');
  assert.equal(resolveAppTarget('https://qstory.ai.kr/partner', 'admin'), 'admin', '같은 탭 다른 페이지에서도 유지');
  assert.equal(resolveAppTarget('https://qstory.ai.kr/?app=prod', 'admin'), null, '?app=prod로 끈다');
  assert.equal(resolveAppTarget('https://qstory.ai.kr/', null), null, '일반 방문자는 운영 그대로');
  assert.equal(resolveAppTarget('https://qstory.ai.kr/?app=evil.example', null), null, '모르는 값은 무시');
  assert.equal(resolveAppTarget('https://qstory.ai.kr/?app=toString', 'hasOwnProperty'), null, '객체 기본 속성 이름도 무시');
  assert.match(tracking, /appUrl = appTarget \? APP_TARGETS\[appTarget\]/);
  assert.match(tracking, /const analyticsUrl = appTarget \? null/);
  assert.match(tracking, /const trafficType = appTarget \? 'qa'/);
});
