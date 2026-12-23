// 겨울방학 그림책 모험대 사전신청이 열리는 시각(한국 시간 2026-12-28 0시). 광고 장(AD-02)에 적힌 "12월 28일~1월 3일"과 같다.
// 이 시각이 지나면 배포 없이 방문자 브라우저에서 저절로 신청 버튼이 열린다. 날짜가 바뀌면 이 값만 고친다.
export const WINTER_PREREG_OPENS_AT = Date.parse('2026-12-28T00:00:00+09:00');

/** 사전신청이 열렸는지. 열리기 전에는 주소에 ?prereg=1을 붙여 열린 모습을 미리 볼 수 있다. */
export function isWinterPreregOpen(now = Date.now(), search = typeof location === 'undefined' ? '' : location.search) {
  if (now >= WINTER_PREREG_OPENS_AT) return true;
  return new URLSearchParams(search).get('prereg') === '1';
}

/** 열리기 전에는 신청 버튼을 숨기고 "12/28일부터 사전 신청 가능" 안내 버튼을 보인다(시안 2941:3431). */
export function applyWinterPreregState(root = document, open = isWinterPreregOpen()) {
  root.querySelectorAll('[data-prereg-cta]').forEach((el) => { el.hidden = !open; });
  root.querySelectorAll('[data-prereg-soon]').forEach((el) => { el.hidden = open; });
}
