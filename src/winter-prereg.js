// 겨울방학 그림책 모험대 사전신청이 열리는 시각(한국 시간 2026-12-28 0시). 겨울 배너 장(3443:12239)에 적힌 "12.28 – 1.3"과 같다.
// 이 시각이 지나면 배포 없이 방문자 브라우저에서 저절로 신청 버튼이 열린다. 날짜가 바뀌면 이 값만 고친다.
export const WINTER_PREREG_OPENS_AT = Date.parse('2026-12-28T00:00:00+09:00');
// 사전신청이 마감되는 시각(한국 시간 2027-01-04 0시). 12/29에 1/11에서 1/3으로 되돌렸다(피그마 3443:12239, 앱 BE #419). 앱 신청 API의 closesAt과 같아야 한다. 마감 뒤에는 1/11까지 구매하기 버튼을 보인다.
export const WINTER_PREREG_CLOSES_AT = Date.parse('2027-01-04T00:00:00+09:00');

/**
 * 지금 사전신청이 어느 단계인지. soon(열리기 전) · open(신청 중) · closed(마감).
 * 주소에 ?prereg=1을 붙이면 신청 중, ?prereg=closed를 붙이면 마감 모습을 미리 볼 수 있다.
 */
export function winterPreregPhase(now = Date.now(), search = typeof location === 'undefined' ? '' : location.search) {
  const preview = new URLSearchParams(search).get('prereg');
  if (preview === 'closed') return 'closed';
  if (now >= WINTER_PREREG_CLOSES_AT) return 'closed';
  if (now >= WINTER_PREREG_OPENS_AT || preview === '1') return 'open';
  return 'soon';
}

/** 사전신청이 열렸는지(신청 중인지). */
export function isWinterPreregOpen(now = Date.now(), search = typeof location === 'undefined' ? '' : location.search) {
  return winterPreregPhase(now, search) === 'open';
}

/**
 * 단계에 맞는 버튼 하나만 보인다. 열리기 전에는 "12/28일부터 사전 신청 가능"(시안 2941:3431),
 * 신청 중에는 신청 버튼, 마감 뒤에는 정식 구매 버튼.
 * 마감 뒤에는 가격 박스 위 "얼리버드 사전 신청" 줄도 data-prereg-when-closed에 적힌 "사전 신청 마감"으로 바꾼다.
 * 예전 호출처럼 true/false를 넘기면 open/soon으로 읽는다.
 */
export function applyWinterPreregState(root = document, phase = winterPreregPhase()) {
  const p = phase === true ? 'open' : phase === false ? 'soon' : phase;
  root.querySelectorAll('[data-prereg-cta]').forEach((el) => { el.hidden = p !== 'open'; });
  root.querySelectorAll('[data-prereg-soon]').forEach((el) => { el.hidden = p !== 'soon'; });
  root.querySelectorAll('[data-prereg-closed]').forEach((el) => { el.hidden = p !== 'closed'; });
  // 마감 뒤에 오는 사람은 사전 신청자가 아니라 정가를 낸다. 그래서 할인 가격 줄을 숨기고 정가 24,900원 줄만 보인다.
  root.querySelectorAll('[data-prereg-price-open]').forEach((el) => { el.hidden = p === 'closed'; });
  root.querySelectorAll('[data-prereg-price-closed]').forEach((el) => { el.hidden = p !== 'closed'; });
  root.querySelectorAll('[data-prereg-when-closed]').forEach((el) => {
    if (el.dataset.preregWhenOpen === undefined) el.dataset.preregWhenOpen = el.textContent;
    el.textContent = p === 'closed' ? el.dataset.preregWhenClosed : el.dataset.preregWhenOpen;
  });
}
