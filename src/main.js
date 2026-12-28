import { wireMotion } from './motion.js';
import { CONTACT_EMAIL, landingMetadata, trackLandingEvent, wireCtas, wireMenu, wireZoom } from './tracking.js';
import { applyWinterPreregState } from './winter-prereg.js';

// 768px 이상은 1920px 시안을 브라우저 폭에 꽉 차게 맞춘다(배율 = 폭 / 1920). 좁으면 줄이고 넓으면 키운다.
// 767px 이하는 시안 무대를 숨기고 모바일 화면(mobile.css)을 보여 주므로 배율을 1로 둔다.
wireZoom({ mobileWidth: 768, maxZoom: Infinity, scale: 1, stage: 1920 });
wireCtas();
wireMenu();
wireMotion();

// 머리글 위 보라색 띠 배너. 사전 신청 중일 때만 보이고, 보일 때는 본문을 띠 높이만큼 내린다(styles: home.css .has-winter-strip).
// 닫기 버튼을 누르면 이 탭(sessionStorage)에서는 다시 띄우지 않는다.
const header = document.querySelector('[data-header]');
const strip = header?.querySelector('.winter-strip');
if (strip) {
  const closeKey = 'qstory-winter-strip-closed';
  const closeButton = header.querySelector('[data-winter-strip-close]');
  const readClosed = () => { try { return sessionStorage.getItem(closeKey) === '1'; } catch { return false; } };
  applyWinterPreregState(header);
  if (readClosed()) strip.hidden = true;
  const syncStrip = () => {
    if (closeButton) closeButton.hidden = strip.hidden;
    document.body.classList.toggle('has-winter-strip', !strip.hidden);
  };
  syncStrip();
  closeButton?.addEventListener('click', () => {
    strip.hidden = true;
    try { sessionStorage.setItem(closeKey, '1'); } catch { /* 저장 못 해도 지금 화면에서는 닫는다 */ }
    syncStrip();
  });
}

trackLandingEvent('landing_view', {
  page: 'landing',
  entry: landingMetadata.utm_source || 'direct',
});

document.querySelectorAll('[data-year]').forEach((year) => (year.textContent = String(new Date().getFullYear())));

const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

/**
 * 자동 넘김. ms마다 next()를 부른다. 다음 중 하나면 넘기지 않는다.
 * - 마우스가 올라가 있거나 안에 초점이 있을 때(정지 버튼에 있는 초점은 빼고)
 * - 정지 버튼(data-auto-toggle)을 눌러 멈췄을 때. 버튼이 여러 개면(첫 화면의 데스크톱·모바일) 함께 바뀐다.
 * - 탭이 가려졌거나 root가 화면에 없을 때
 * 움직임 줄이기 설정이면 처음부터 돌리지 않고 정지 버튼도 숨긴다.
 * 돌려주는 restart()를 부르면 기다리는 시간을 처음부터 다시 센다. 손으로 넘긴 직후 바로 또 넘어가지 않게 한다.
 */
function autoplay(root, next, ms) {
  const toggles = [...root.querySelectorAll('[data-auto-toggle]')];
  if (reducedMotion) {
    toggles.forEach((toggle) => (toggle.hidden = true));
    return { restart() {} };
  }
  let hovering = false;
  let focused = false;
  let userPaused = false;
  let timer = 0;
  // 마우스일 때만 멈춘다. 터치 화면은 탭하면 mouseenter만 오고 mouseleave가 오지 않아서 한 번 누르면 영영 멈췄다(QA 12-02).
  root.addEventListener('pointerenter', (event) => (hovering = event.pointerType === 'mouse'));
  root.addEventListener('pointerleave', () => (hovering = false));
  // 키보드 초점일 때만 멈춘다. 휴대폰에서 점을 탭하면 버튼에 초점이 남아 자동 넘김이 멈춰 버렸다.
  root.addEventListener('focusin', (event) => (focused = !toggles.includes(event.target) && event.target.matches?.(':focus-visible') === true));
  root.addEventListener('focusout', () => (focused = false));
  toggles.forEach((toggle) =>
    toggle.addEventListener('click', () => {
      userPaused = !userPaused;
      toggles.forEach((each) => {
        each.setAttribute('aria-pressed', String(userPaused));
        each.setAttribute('aria-label', userPaused ? '자동 넘김 다시 재생' : '자동 넘김 멈추기');
      });
    }),
  );
  const restart = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      restart();
      if (userPaused || hovering || focused || document.hidden || root.getClientRects().length === 0) return;
      next();
    }, ms);
  };
  restart();
  return { restart };
}

// 머리글 메뉴: 지금 보는 구역 표시(aria-current).
const sectionLinks = [...document.querySelectorAll('.header-nav a[href^="#"]')];
const sectionTargets = sectionLinks.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
const setCurrentSection = (id) => {
  sectionLinks.forEach((link) => {
    if (link.getAttribute('href') === `#${id}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
};
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target.id) setCurrentSection(visible.target.id);
    },
    { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.2] },
  );
  // 첫 화면도 지켜봐서, 맨 위로 돌아오면 표시를 지운다(메뉴에 #top 링크가 없으니 모두 해제된다).
  [document.querySelector('#top'), ...sectionTargets].filter(Boolean).forEach((section) => observer.observe(section));
}

// 첫 화면: 다섯 장(AD-01·AD-02·LP-01~03)을 6초마다 넘긴다(autoplay 규칙).
// 데스크톱 시안(data-slide)과 모바일 화면(data-m-slide)이 같은 번호로 함께 넘어간다. 둘 중 하나는 CSS로 숨겨져 있다.
// 자동 넘김은 섹션 전체에 건다. 예전엔 데스크톱 무대(.hero-art)에 걸어서 무대가 숨는 모바일에서는 한 번도 넘어가지 않았다(QA 12-02).
const carousel = document.querySelector('[data-carousel]');
if (carousel) {
  const groups = [[...carousel.querySelectorAll('[data-slide]')], [...carousel.querySelectorAll('[data-m-slide]')]];
  const dots = [...carousel.querySelectorAll('[data-dot]')];
  const HERO_BG = ['#fffdf5', '#ffffff', '#7550d3', '#fff5f8', '#7bd9a6']; // AD-01 수정안(3494:7212)·겨울 배너(3443:12239)·LP-01·LP-02 수정안(3494:7763)·LP-03 바탕색
  const count = groups[0].length || groups[1].length;
  // 겨울 사전신청 장(1번, 수정안 3443:12239)은 늘 보인다. 열리기 전에는 버튼만 "12/28일부터 사전 신청 가능"으로 바뀐다(시안 2941:3418).
  // 한국 시간 12월 28일 0시가 지나면 저절로 신청 버튼이 열린다(winter-prereg.js).
  applyWinterPreregState(carousel);
  let current = 0;
  const show = (index, step = 1) => {
    current = (index + count) % count;
    groups.flat().forEach((slide) => {
      const on = Number(slide.dataset.slide ?? slide.dataset.mSlide) === current;
      slide.classList.toggle('is-on', on);
      slide.toggleAttribute('inert', !on);
      if (on) slide.removeAttribute('aria-hidden');
      else slide.setAttribute('aria-hidden', 'true');
    });
    dots.forEach((dot) => {
      if (Number(dot.dataset.dot) === current) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    carousel.style.setProperty('--hero-bg', HERO_BG[current]);
    // 밝은 광고 장(0·1)과 진한 LP 장은 점 색이 다르다. home.css·mobile.css가 이 값으로 고른다.
    carousel.dataset.heroSlide = String(current);
  };
  const auto = autoplay(carousel, () => show(current + 1), 6000);
  const go = (index, step = 1) => {
    show(index, step);
    auto.restart();
  };
  dots.forEach((dot) => dot.addEventListener('click', () => go(Number(dot.dataset.dot))));

  // 모바일: 옆으로 쓸어 넘긴다. 가로로 40px 넘게, 세로보다 많이 움직였을 때만 넘겨서 세로 스크롤과 헷갈리지 않게 한다.
  const track = carousel.querySelector('.m-hero-track');
  let startX = 0;
  let startY = 0;
  track?.addEventListener('touchstart', (event) => ({ clientX: startX, clientY: startY } = event.changedTouches[0]), { passive: true });
  track?.addEventListener(
    'touchend',
    (event) => {
      const dx = event.changedTouches[0].clientX - startX;
      const dy = event.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(current + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    },
    { passive: true },
  );
}

// POINT 1(이용 방법): 항목을 누르면 그 항목이 펼쳐진 시안 상태로 바꾼다.
// 데스크톱 시안(data-acc-state)과 모바일 아코디언(data-m-acc-item)이 같은 번호로 함께 바뀐다. 둘 중 하나는 CSS로 숨겨져 있다.
// 가만히 두면 5초마다 다음 항목으로 넘긴다(autoplay 규칙). 자동 넘김은 구역 전체에 걸어서 데스크톱 무대가 숨는 모바일에서도 돈다.
const acc = document.querySelector('[data-acc]');
const how = acc?.closest('section');
if (how) {
  const states = [...acc.querySelectorAll('[data-acc-state]')];
  const mItems = [...how.querySelectorAll('[data-m-acc-item]')];
  const mShots = [...how.querySelectorAll('[data-m-acc-shot]')];
  const mDots = [...how.querySelectorAll('[data-m-acc-dot]')];
  const mTitle = how.querySelector('[data-m-how-title]');
  const mSub = how.querySelector('[data-m-how-sub]');
  let current = 0;
  const show = (index) => {
    current = (index + states.length) % states.length;
    states.forEach((state, i) => (state.hidden = i !== current));
    mItems.forEach((button, i) => {
      const open = i === current;
      button.setAttribute('aria-expanded', String(open));
      button.closest('.m-point').classList.toggle('is-open', open);
      document.getElementById(button.getAttribute('aria-controls')).hidden = !open;
    });
    mShots.forEach((shot, i) => {
      shot.classList.toggle('is-on', i === current);
      if (i === current) shot.removeAttribute('aria-hidden');
      else shot.setAttribute('aria-hidden', 'true');
    });
    mDots.forEach((dot, i) => {
      if (i === current) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    if (mTitle) mTitle.innerHTML = current === 2
      ? '아이와 캐릭터의 활발한 <em class="m-em--orange">상호작용</em>'
      : '듣기만 하는 동화에서, <em class="m-em--orange">대화하는 동화</em>로';
    if (mSub) mSub.innerHTML = current === 0
      ? '큐돌이가 아이의 친구가 되어<br>함께 이야기하고, 묻고, 대답해요.'
      : '동화 속 등장인물이 아이의 친구가 되어<br>함께 이야기하고, 묻고, 대답해요.';
  };
  const auto = autoplay(how, () => show(current + 1), 5000);
  how.addEventListener('click', (event) => {
    const button = event.target.closest('[data-acc-item], [data-m-acc-item], [data-m-acc-dot]');
    if (!button) return;
    show(Number(button.dataset.accItem ?? button.dataset.mAccItem ?? button.dataset.mAccDot));
    auto.restart();
    if (button.dataset.accItem !== undefined) states[current].querySelector(`[data-acc-item="${current}"]`)?.focus();
  });
}

// 자주 묻는 질문: 하나를 열면 같은 목록(데스크톱·모바일 각각)의 나머지는 닫는다.
document.querySelectorAll('.faq-list details').forEach((detail) => {
  detail.addEventListener('toggle', () => {
    if (!detail.open) return;
    detail.closest('.faq-list').querySelectorAll('details[open]').forEach((other) => {
      if (other !== detail) other.removeAttribute('open');
    });
  });
});

// 개인정보처리방침·이용약관: 공개 주소가 아직 없어 문의 메일로 안내한다.
const legalNotes = [...document.querySelectorAll('[data-legal-note]')];
const LEGAL_LABEL = { privacy: '개인정보처리방침', terms: '이용약관' };
document.querySelectorAll('[data-legal]').forEach((button) => {
  button.addEventListener('click', () => {
    const label = LEGAL_LABEL[button.dataset.legal] ?? '문서';
    legalNotes.forEach((legalNote) => {
      legalNote.innerHTML = '';
      legalNote.append(`${label} 전문은 `);
      const link = document.createElement('a');
      link.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${label} 요청`)}`;
      link.textContent = CONTACT_EMAIL;
      legalNote.append(link, '으로 요청해 주시면 보내 드려요.');
    });
  });
});
