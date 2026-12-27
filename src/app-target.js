// QA용 앱 주소 바꾸기. 관리자 /qa가 웹사이트를 ?app=admin(개발 QA 창), ?app=qa(운영 QA 창), ?app=dev로 열면
// 로그인·가입·사전신청·무료 체험 링크가 운영(demo.qstory.ai.kr) 대신 그 주소로 간다.
// QA 창과 같은 주소로 돌아가야 /qa의 테스트 계정 로그인이 iframe 안에서 이어진다.
// 일반 방문자는 이 값을 붙이지 않으니 그대로 운영으로 간다. 모르는 값은 무시한다.
// 같은 탭에서 협업 문의 같은 다른 페이지로 옮겨도 유지되게 sessionStorage에 남긴다. ?app=prod로 끈다.

export const APP_TARGETS = {
  dev: 'https://dev.qstory.ai.kr',
  admin: 'https://admin.qstory.ai.kr',
  qa: 'https://qa.qstory.ai.kr',
};
export const APP_TARGET_STORAGE_KEY = 'qstory.landing.app-target';

const known = (value) => (value && Object.hasOwn(APP_TARGETS, value) ? value : null);

/** 주소의 app 값과 저장된 값으로 이번 페이지의 대상 이름(dev·admin·qa 또는 null)을 정한다. */
export function resolveAppTarget(href, stored) {
  const requested = new URL(href).searchParams.get('app');
  if (requested === 'prod') return null;
  return known(requested) ?? known(stored);
}

export function readAppTarget() {
  let stored = null;
  try {
    stored = globalThis.sessionStorage?.getItem(APP_TARGET_STORAGE_KEY) ?? null;
  } catch {
    // 저장소를 못 쓰면 주소 값만 본다.
  }
  const target = resolveAppTarget(window.location.href, stored);
  try {
    if (target) globalThis.sessionStorage?.setItem(APP_TARGET_STORAGE_KEY, target);
    else globalThis.sessionStorage?.removeItem(APP_TARGET_STORAGE_KEY);
  } catch {
    // 유지가 안 돼도 이번 페이지는 주소 값대로 간다.
  }
  return target;
}
