// 랜딩 공통: 체험 주소·자체 통계(beta-events)·GA4·머리글·메일 복사. index.html과 partner.html이 함께 쓴다.
import { initGoogleAnalytics } from './ga.js';
import { APP_TARGETS, readAppTarget } from './app-target.js';

const configuredAnalyticsUrl = import.meta.env.VITE_ANALYTICS_URL?.trim() ?? '';
const configuredGaMeasurementId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim() ?? '';
const configuredLandingRelease = import.meta.env.VITE_LANDING_RELEASE?.trim() ?? '';
const configuredAppUrl = import.meta.env.VITE_APP_URL?.trim() ?? '';
const SESSION_STORAGE_KEY = 'qstory.beta.session.v1';
const LANDING_RELEASE = configuredLandingRelease || 'figma-renewal-20261015';
const TRAFFIC_TYPES = new Set(['beta', 'qa', 'dev']);
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export const CONTACT_EMAIL = 'qstoryai@gmail.com';

function getPlayerUrl(value) {
  if (!value) return null;

  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    return url.toString();
  } catch {
    return null;
  }
}

// 자체 통계는 데모 앱의 프록시(/api/qstory/v1/beta-events, 랜딩 출처 CORS 허용)로 보낸다. 예전 Supabase Edge Function
// 주소(/functions/v1/beta-events)는 없어졌으므로(405) 그 값이 환경변수에 남아 있어도 기본 주소를 쓴다.
const DEFAULT_ANALYTICS_URL = 'https://demo.qstory.ai.kr/api/qstory/v1/beta-events';
const LEGACY_ANALYTICS_PATH = /\/functions\/v1\/beta-events\/?$/;

function getAnalyticsUrl(value) {
  const configured = getPlayerUrl(value);
  if (!configured || LEGACY_ANALYTICS_PATH.test(new URL(configured).pathname)) return DEFAULT_ANALYTICS_URL;
  return configured;
}

// 웹앱(로그인·가입). /login은 앱 첫 화면의 로그인 단계로 넘어가고 거기서 회원가입도 고를 수 있다(Q-story-fe App.tsx).
const DEFAULT_APP_URL = 'https://demo.qstory.ai.kr';
// 관리자 /qa가 ?app=admin·qa·dev로 열면 앱 링크를 그 주소로 보낸다(app-target.js).
const appTarget = readAppTarget();
export const appUrl = appTarget ? APP_TARGETS[appTarget] : (getPlayerUrl(configuredAppUrl) ?? DEFAULT_APP_URL).replace(/\/+$/, '');
export const loginUrl = `${appUrl}/login`;
// 회원가입은 앱 /signup으로 바로 보낸다. 앱이 역할 고르기(교사·학부모) 화면을 연다.
export const signupUrl = `${appUrl}/signup`;
// 겨울방학 사전신청은 앱 /winter 신청 화면에서 받는다. 회원은 로그인 이메일로, 비회원은 이메일 인증으로 신청한다.
export const winterUrl = `${appUrl}/winter`;
// 협업 문의도 같은 프록시(랜딩 출처 CORS 허용)로 백엔드 POST /v1/partnership-inquiries에 보낸다.
export const partnershipUrl = `${appUrl}/api/qstory/v1/partnership-inquiries`;

// 무료 체험은 회원가입 없이 《나 대신 좀 자 줘!》 읽기 전 활동부터 시작한다(웹앱 /stories/SLEEP/before).
// 예전 플레이어 주소 환경변수(헨젤과 그레텔 /demo)는 더 쓰지 않는다. 앱 주소를 바꿀 때는 VITE_APP_URL만 고치면 된다.
export const TRIAL_PATH = '/stories/SLEEP/before';
const playerUrl = getPlayerUrl(`${appUrl}${TRIAL_PATH}`);
// QA 주소로 연결한 동안은 운영 통계(beta-events)에 남기지 않는다.
const analyticsUrl = appTarget ? null : getAnalyticsUrl(configuredAnalyticsUrl);

function trafficTypeForUrl(value) {
  const url = new URL(value);
  const requested = url.searchParams.get('traffic_type');
  if (requested && TRAFFIC_TYPES.has(requested)) return requested;
  if (url.hostname === 'localhost' || url.hostname === '127.0.0.1') return 'dev';
  if (url.hostname.endsWith('.vercel.app')) return 'qa';
  return 'beta';
}

function acquisitionMetadata(value) {
  const params = new URL(value).searchParams;
  return [
    ['utm_source', 'utm_source'],
    ['utm_medium', 'utm_medium'],
    ['utm_campaign', 'utm_campaign'],
    ['utm_content', 'utm_content'],
  ].reduce((metadata, [parameter, key]) => {
    const entry = params.get(parameter)?.trim().slice(0, 80);
    if (entry) metadata[key] = entry;
    return metadata;
  }, {});
}

/**
 * 겨울방학 사전신청 경로(앱 winter-entry.ts와 같은 값). 앱 홈 배너는 from=home_banner, 안내 메일은 from=email,
 * 완독 리포트는 from=report로 들어온다. 모르는 값은 버린다.
 */
const ENTRY_FROMS = new Set(['email', 'home_banner', 'report', 'landing']);

export function entryFromUrl(value) {
  const from = new URL(value).searchParams.get('from');
  return from && ENTRY_FROMS.has(from) ? from : null;
}

const trafficType = appTarget ? 'qa' : trafficTypeForUrl(window.location.href);
const entryFrom = entryFromUrl(window.location.href);
export const landingMetadata = {
  traffic_type: trafficType,
  landing_release: LANDING_RELEASE,
  ...acquisitionMetadata(window.location.href),
  ...(entryFrom ? { entry_from: entryFrom } : {}),
};

function createSessionId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (character) => {
    const random = Math.floor(Math.random() * 16);
    const value = character === 'x' ? random : (random & 0x3) | 0x8;
    return value.toString(16);
  });
}

function getSessionId() {
  const fromUrl = new URL(window.location.href).searchParams.get('session_id');
  if (fromUrl && UUID_PATTERN.test(fromUrl)) {
    try {
      globalThis.localStorage?.setItem(SESSION_STORAGE_KEY, fromUrl);
    } catch {
      // 분석 식별자가 체험 진입을 막아서는 안 된다.
    }
    return fromUrl;
  }

  try {
    const stored = globalThis.localStorage?.getItem(SESSION_STORAGE_KEY);
    if (stored && UUID_PATTERN.test(stored)) return stored;
  } catch {
    // 저장소 접근이 제한된 환경에서는 새 세션으로 계속한다.
  }

  const created = createSessionId();
  try {
    globalThis.localStorage?.setItem(SESSION_STORAGE_KEY, created);
  } catch {
    // 저장 실패는 비차단 조건이다.
  }
  return created;
}

const sessionId = getSessionId();
export const trackGaEvent = initGoogleAnalytics({ measurementId: configuredGaMeasurementId, trafficType });

/** 자체 통계 한 건. 전송 성공(2xx)이면 true - 실패해도 체험 흐름은 막지 않는다. */
export function trackLandingEvent(eventName, metadata = {}) {
  if (!analyticsUrl) return Promise.resolve(false);
  return fetch(analyticsUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      event_id: createSessionId(),
      session_id: sessionId,
      event_name: eventName,
      source: 'landing',
      occurred_at: new Date().toISOString(),
      metadata: { ...landingMetadata, ...metadata },
      schema_version: 1,
    }),
    keepalive: true,
    priority: 'low',
  })
    .then(async (response) => {
      // 응답 본문까지 소비해 keepalive 요청이 끝나도록 한다.
      // 헤더만 확인하고 두면 Chromium에서 로딩 중인 요청으로 남을 수 있다.
      await response.arrayBuffer();
      return response.ok;
    })
    .catch(() => false);
}

function playerUrlForSession(value) {
  if (!value) return null;
  const url = new URL(value);
  url.searchParams.set('session_id', sessionId);
  url.searchParams.set('traffic_type', trafficType);
  return url.toString();
}

const sessionPlayerUrl = playerUrlForSession(playerUrl);

/**
 * 로그인·회원가입·앱 안쪽 화면 링크에도 통계 세션과 지금 주소의 utm을 붙인다(노션 Q-120).
 * 앱이 같은 세션을 이어 쓰고 가입 때 첫 유입 경로를 계정에 남긴다. 붙이지 않으면 앱에서 새 세션이 돼 유입이 끊긴다.
 */
export function appLinkForSession(value, linkEntryFrom = null) {
  const url = new URL(value);
  url.searchParams.set('session_id', sessionId);
  url.searchParams.set('traffic_type', trafficType);
  for (const [key, entry] of Object.entries(acquisitionMetadata(window.location.href))) {
    if (!url.searchParams.has(key)) url.searchParams.set(key, entry);
  }
  // 사전신청 경로 - 랜딩에 들어온 경로(메일·앱 배너 등)가 먼저고, 없으면 버튼에 적힌 값(사전 신청 버튼은 landing).
  const from = entryFrom ?? linkEntryFrom;
  if (from && !url.searchParams.has('from')) url.searchParams.set('from', from);
  return url.toString();
}

function trackCta(location) {
  void trackLandingEvent('landing_cta_click', { cta_location: location });
  trackGaEvent('cta_click', { cta_location: location });
}

/** CTA: 무료 체험(플레이어), 로그인/회원가입(웹앱), 겨울방학 사전신청(웹앱 /winter), 협업하기(/partner). */
export function wireCtas() {
  const statuses = document.querySelectorAll('[data-cta-status]');
  document.querySelectorAll('[data-player-link]').forEach((link) => {
    link.addEventListener('click', () => trackCta(link.dataset.ctaLocation ?? 'unknown'));

    if (sessionPlayerUrl) {
      link.href = sessionPlayerUrl;
      link.removeAttribute('aria-disabled');
      return;
    }

    link.href = '#start';
    link.setAttribute('aria-disabled', 'true');
    link.addEventListener('click', (event) => {
      event.preventDefault();
      statuses.forEach((status) => (status.textContent = '체험 주소를 연결하는 중이에요. 잠시 후 다시 확인해 주세요.'));
    });
  });

  document.querySelectorAll('[data-app-login]').forEach((link) => {
    link.href = appLinkForSession(loginUrl, link.dataset.entryFrom ?? null);
    link.addEventListener('click', () => trackCta(link.dataset.ctaLocation ?? 'login'));
  });

  document.querySelectorAll('[data-app-signup]').forEach((link) => {
    link.href = appLinkForSession(signupUrl, link.dataset.entryFrom ?? null);
    link.addEventListener('click', () => trackCta(link.dataset.ctaLocation ?? 'signup'));
  });

  document.querySelectorAll('[data-app-winter]').forEach((link) => {
    link.href = appLinkForSession(winterUrl, link.dataset.entryFrom ?? null);
    link.addEventListener('click', () => trackCta(link.dataset.ctaLocation ?? 'winter'));
  });

  document.querySelectorAll('[data-partner-link]').forEach((link) => {
    link.addEventListener('click', () => trackCta(link.dataset.ctaLocation ?? 'partner'));
  });
}

/**
 * 데스크톱 시안(1440px)을 화면 폭에 맞춘 배율(--z). mobileWidth 미만은 1로 둔다(협업 문의 화면 기본 900).
 * maxZoom은 넓은 화면에서 키울 한도다. 협업 문의 화면은 1(키우지 않음), 랜딩은 Infinity로 브라우저 폭을 꽉 채운다.
 * scale은 화면 폭 중 무대가 차지할 비율이다. 0.8이면 무대가 폭의 80%가 되고 남은 양옆은 구역 배경색이 채운다.
 * 폭은 세로 스크롤바를 뺀 clientWidth로 잰다. innerWidth로 재면 스크롤바 폭만큼 무대가 넘쳐 오른쪽이 잘린다.
 */
export function wireZoom({ mobileWidth = 900, maxZoom = 1, scale = 1, stage = 1440 } = {}) {
  const apply = () => {
    const width = document.documentElement.clientWidth || window.innerWidth;
    const zoom = width < mobileWidth ? 1 : Math.min(maxZoom, (width * scale) / stage);
    document.documentElement.style.setProperty('--z', String(zoom));
  };
  apply();
  window.addEventListener('resize', apply, { passive: true });
}

/** 메뉴 버튼은 데스크톱·모바일 머리글에 하나씩 있고(보이는 건 화면 폭에 따라 하나), 둘 다 같은 메뉴를 연다. */
export function wireMenu() {
  const buttons = [...document.querySelectorAll('[data-menu-button]')];
  const menu = document.querySelector('[data-menu]');
  if (!buttons.length || !menu) return;
  let opener = buttons[0];
  const sync = (open) =>
    buttons.forEach((button) => {
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    });
  const close = () => {
    menu.hidden = true;
    sync(false);
  };
  buttons.forEach((button) =>
    button.addEventListener('click', () => {
      const open = menu.hidden;
      menu.hidden = !open;
      opener = button;
      sync(open);
      // 옆에서 여는 패널이면 닫기 버튼으로 초점을 옮긴다. 패널이 숨은 화면(모바일)에서는 아무 일도 없다.
      if (open) menu.querySelector('button[data-menu-close]')?.focus();
    }),
  );
  // 링크를 누르거나, 닫기 버튼·뒤 어두운 판(data-menu-close)을 누르면 닫는다.
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) close();
    else if (event.target.closest('[data-menu-close]')) {
      close();
      opener.focus();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) {
      close();
      opener.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!menu.hidden && !event.target.closest('[data-menu]') && !event.target.closest('[data-menu-button]')) close();
  });
}

/** 문의 메일 복사(선택 가능한 글자 + 복사 버튼). */
export function wireEmailCopy() {
  const toast = document.querySelector('[data-copy-toast]');
  let timer;
  const show = (text) => {
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add('is-on');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('is-on'), 1800);
  };
  document.querySelectorAll('[data-copy-email]').forEach((button) => {
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        show('메일 주소를 복사했어요.');
      } catch {
        const range = document.createRange();
        const target = button.parentElement?.querySelector('[data-email]');
        if (target) {
          range.selectNodeContents(target);
          const selection = window.getSelection();
          selection?.removeAllRanges();
          selection?.addRange(range);
        }
        show(`${CONTACT_EMAIL} - 선택된 주소를 복사해 주세요.`);
      }
    });
  });
}
