// 랜딩 안내 화면(둘러보기·고객 후기·멤버십·웹앱) 공용 스크립트. 화면 이름은 <body data-page>에서 읽는다.
import { appLinkForSession, appUrl, landingMetadata, trackGaEvent, trackLandingEvent, wireCtas, wireMenu } from './tracking.js';

wireCtas();
wireMenu();
trackLandingEvent('landing_view', { page: document.body.dataset.page ?? 'unknown', entry: landingMetadata.utm_source || 'direct' });

// 웹앱 안쪽 화면(서재·동화)으로 가는 링크. 주소는 VITE_APP_URL(기본 demo.qstory.ai.kr) 기준으로 붙인다.
document.querySelectorAll('[data-app-path]').forEach((link) => {
  link.href = appLinkForSession(`${appUrl}${link.dataset.appPath}`);
  link.addEventListener('click', () => {
    const location = link.dataset.ctaLocation ?? 'app-link';
    void trackLandingEvent('landing_cta_click', { cta_location: location });
    trackGaEvent('cta_click', { cta_location: location });
  });
});

// 둘러보기 분류 탭: 누른 탭만 aria-pressed=true, 카드는 data-kind로 거른다.
const tabs = [...document.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('[data-kind]')];
const status = document.querySelector('[data-filter-status]');
tabs.forEach((tab) =>
  tab.addEventListener('click', () => {
    const kind = tab.dataset.filter;
    tabs.forEach((other) => other.setAttribute('aria-pressed', String(other === tab)));
    let shown = 0;
    cards.forEach((card) => {
      card.hidden = kind !== 'all' && card.dataset.kind !== kind;
      if (!card.hidden) shown += 1;
    });
    if (status) status.textContent = `${tab.textContent.trim()} 동화 ${shown}편`;
  }),
);
