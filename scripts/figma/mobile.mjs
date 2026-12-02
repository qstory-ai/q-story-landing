// 모바일(767px 이하) 화면. 시안이 없어 데스크톱 시안(Figma 1401:1381)의 문구·색·그림을 세로 흐름으로 다시 짠 것이다.
// assemble.mjs가 각 구역 안에 <div class="m">로 넣는다. 데스크톱 무대(.art)와 같은 구역을 쓰므로 구역 수와 id는 그대로다.
// 글자 크기는 디자인 시스템 단계(30/24/18/16/14/12)만, 여백은 4의 배수 토큰(--sp-*)만 쓴다.
// /assets/mobile/*.webp 는 데스크톱 시안의 태블릿 목업을 잘라 둔 그림이다(scripts/figma/mobile-shots.mjs).

// 모바일 그림. .m이 display: none이어도 Chromium은 지연 로딩 그림을 부모 구역이 가까워지면 받는다.
// 그래서 768px 이상에서는 <source>가 1x1 빈 GIF(data URI)를 고르게 해 요청 자체를 막는다.
import { mobileImages, mobileHeroSizes, mobileSrcset } from '../responsive-images.mjs';

const BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const img = (src, alt, w, h, cls = '', eager = false) => {
  const name = src.split('/').pop().replace('.webp', '');
  const responsive = mobileImages.includes(name)
    ? ` srcset="${mobileSrcset(name)}" sizes="${name.startsWith('hero') ? mobileHeroSizes : 'calc(100vw - 80px)'}"`
    : '';
  return `<picture><source media="(min-width: 768px)" srcset="${BLANK}"><img${cls ? ` class="${cls}"` : ''} src="${src}"${responsive} alt="${alt}" width="${w}" height="${h}" loading="${eager ? 'eager' : 'lazy'}" decoding="async"${eager ? ' fetchpriority="high"' : ''}></picture>`;
};
const chip = (text, tone = 'purple') => `<p class="m-chip m-chip--${tone}">${text}</p>`;
const head = ({ chip: c, tone, title, sub, tag = 'h2' }) =>
  `<div class="m-head">${c ? chip(c, tone) : ''}<${tag} class="m-title">${title}</${tag}>${sub ? `<p class="m-sub">${sub}</p>` : ''}</div>`;
const check = '<svg class="m-check" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10"/><path d="M5.5 10.2l3 3 6-6.4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// 자주 묻는 질문. 데스크톱 목록과 모바일 목록이 함께 쓴다. 질문은 시안(1332:2332), 답은 운영 중인 랜딩 문구다.
export const faqData = [
  ['무료로 체험할 수 있나요? 어떤 동화가 있나요?', '현재 Q-Story는 별도의 앱 설치나 회원가입 없이 무료로 체험할 수 있어요. 지금 바로 꼬마 로봇 두두와 단이의 이야기를 담은 《나 대신 좀 자 줘!》를 통해 동화 속 질문과 대화, 독후 활동 등 Q-Story의 주요 기능을 경험해보세요.'],
  ['몇 살 아이가 이용하기에 좋은가요?', 'Q-Story는 4~9세 아이들을 위한 인터랙티브 동화 서비스예요. 아직 글을 읽지 못하는 아이부터 스스로 책을 읽기 시작한 아이까지, 재미있게 이야기를 즐기고 자신의 생각을 표현할 수 있어요.'],
  ['일반 동화 영상이나 오디오북과 무엇이 다른가요?', 'Q-Story는 단순히 보고 듣는 동화가 아닌, 아이가 직접 참여하는 동화예요. 이야기 속 궁금한 점을 자유롭게 질문하고, 등장인물과 대화하거나 자신만의 새로운 이야기를 만들어볼 수 있어요.'],
  ['아이 혼자서도 이용할 수 있나요?', '글을 읽거나 쓰지 못해도 음성 내레이션과 음성 대화를 통해 동화를 즐길 수 있어요. 처음에는 부모님과 함께 이용해 보시고, 익숙해지면 보호자의 감독 아래 아이가 스스로 이야기를 즐길 수 있도록 해 주세요.'],
  ['어떤 기기에서 이용할 수 있나요?', '별도의 앱 설치 없이 웹 브라우저를 통해 이용할 수 있어요. 아이가 동화 속 그림을 생생하게 감상하고 편하게 대화할 수 있도록 태블릿 이용을 권장해요. 음성 대화를 위해 마이크 사용을 허용해 주세요.'],
  ['아이가 동화를 읽은 뒤 부모님은 무엇을 확인할 수 있나요?', '독서 리포트를 통해 아이가 어떤 질문을 했고, 어떤 생각과 상상을 펼쳤는지 확인할 수 있어요. 아이의 능력을 점수로 평가하는 것이 아니라, 평소에 미처 알지 못했던 아이의 관심사와 생각을 발견하고 함께 이야기를 나눌 수 있도록 도와드려요.'],
  ['아이와 AI의 대화는 안전한가요?', 'Q-Story는 아이들이 이용하는 서비스인 만큼 안전하고 교육적인 대화를 중요하게 생각해요. 폭력적이거나 아이의 연령에 부적절한 질문과 답변이 오가지 않도록 대화 방식을 설계했으며, 아이의 눈높이와 동화의 맥락에 맞는 대화가 이어질 수 있도록 돕고 있어요.'],
  ['아이의 음성과 독서 기록은 어떻게 관리되나요?', '아이의 음성은 질문을 인식하고 AI가 답변을 제공하는 데 사용되며, 질문과 독서 기록은 아이의 독서 경험을 기록하고 리포트를 제공하는 데 활용돼요. 자세한 개인정보 수집·이용 목적과 보관 기간, 삭제 방법은 개인정보처리방침을 통해 확인하실 수 있어요.'],
];

export function mobileHeader(logoSrc) {
  return `<div class="m m-bar">
        <a class="m-logo" href="#top" aria-label="Q-Story 홈">${img(logoSrc, 'Q-Story', 112, 40, '', true)}</a>
        <a class="m-bar-login" data-app-login data-cta-location="header-mobile-login" href="https://demo.qstory.ai.kr/login">로그인</a>
        <a class="m-bar-cta" href="#start" data-player-link data-cta-location="header-mobile">무료 체험</a>
        <button type="button" class="m-menu-button" aria-label="메뉴 열기" aria-expanded="false" aria-controls="site-menu" data-menu-button>
          <span aria-hidden="true"></span>
        </button>
      </div>`;
}

export function mobileSections() {
  const s = {};

  s.top = `<div class="m m-hero" data-m-hero="">
        <div class="m-hero-track">
        <div class="m-hero-slide is-on" data-m-slide="0" role="group" aria-roledescription="슬라이드" aria-label="1 / 3">
        <p class="m-hero-lead">책은 읽어주고 싶은데, 오늘은 조금 쉬고 싶을 때</p>
        <h1 class="m-title m-title--hero">아이에게 좋은 시간을,<br>부모에게도 나만의 시간을.</h1>
        <p class="m-sub">읽고, 묻고, 대화하며 자신의 생각을 펼치는<br>AI 인터랙티브 동화, Q-Story.</p>
        <div class="m-btns">
          <a class="m-btn m-btn--white" href="#start" data-player-link="" data-cta-location="hero-mobile">동화 체험하기 →</a>
          <a class="m-btn m-btn--line" href="#how" data-cta-location="hero-how-mobile">어떻게 이용하나요? →</a>
        </div>
        ${img("/assets/mobile/hero.webp", "Q-Story 동화 화면. 단이가 두두에게 질문하고 두두가 듣고 있다", 710, 595, "m-hero-img", true)}
        </div>
        <div class="m-hero-slide" data-m-slide="1" role="group" aria-roledescription="슬라이드" aria-label="2 / 3" aria-hidden="true" inert="">
        <p class="m-chip m-chip--hero-pink">호기심 쑥쑥</p>
        <h2 class="m-title m-title--hero">동화 속 친구에게<br>직접 질문해보세요</h2>
        <p class="m-sub">궁금한 건 마음껏 묻고,<br>나만의 생각으로 이야기를 만들어가요</p>
        <div class="m-btns">
          <a class="m-btn m-btn--white" href="#start" data-player-link="" data-cta-location="hero-2-mobile">동화 체험하기 →</a>
        </div>
        ${img("/assets/mobile/hero-2.webp", "두두와 나눈 대화. 왜 양말로 깃발을 만들었는지 묻고 두두가 대답한다", 700, 587, "m-hero-img", false)}
        </div>
        <div class="m-hero-slide" data-m-slide="2" role="group" aria-roledescription="슬라이드" aria-label="3 / 3" aria-hidden="true" inert="">
        <p class="m-chip m-chip--hero-green">생각 한 걸음</p>
        <h2 class="m-title m-title--hero">정답을 찾는 아이보다<br>질문을 만드는 아이로</h2>
        <p class="m-sub">궁금해하고, 생각하고, 표현하는 힘.<br>Q-Story의 동화에서 시작해요.</p>
        <div class="m-btns">
          <a class="m-btn m-btn--white" href="#start" data-player-link="" data-cta-location="hero-3-mobile">동화 체험하기 →</a>
        </div>
        ${img("/assets/mobile/hero-3.webp", "태블릿 속 Q-Story 화면. 아름 기자가 두두를 인터뷰하고 있다", 600, 503, "m-hero-img", false)}
        </div>
        </div>
        <div class="m-hero-dots">
          <button type="button" class="m-hero-dot" data-dot="0" aria-label="1번 슬라이드 보기" aria-current="true"></button>
          <button type="button" class="m-hero-dot" data-dot="1" aria-label="2번 슬라이드 보기"></button>
          <button type="button" class="m-hero-dot" data-dot="2" aria-label="3번 슬라이드 보기"></button>
          <button type="button" class="auto-toggle auto-toggle--m-hero" data-auto-toggle="" aria-pressed="false" aria-label="자동 넘김 멈추기"><span class="auto-toggle-icon" aria-hidden="true"></span></button>
        </div>
      </div>`;

  const quotes = [
    ['현실적인 마음', '“매번 옆에서 챙겨주지 않아도 아이가 즐겁게 할 수 있는 게 있으면 좋겠어요”', '잠깐의 여유가 필요한 순간'],
    ['교육적인 마음', '“이왕이면 아이의 성장에 도움이 되는 콘텐츠였으면 좋겠어요.”', '아이에게 좋은 것을 주고 싶은 순간'],
  ];
  s.about = `<div class="m m-wrap">
        ${head({ chip: '부모의 마음', title: '아이에게 좋은 것만 주고 싶은 마음,<br>하지만 현실은 쉽지 않죠.' })}
        <div class="m-mascot">${img('/assets/figma/problem/16c30.webp', '', 386, 410)}</div>
        <ul class="m-cards">${quotes
          .map(([tag, q, when]) => `<li class="m-card m-card--lavender m-quote">${chip(tag)}<p class="m-card-body m-card-body--strong">${q}</p><p class="m-tag">${when}</p></li>`)
          .join('')}</ul>
        <p class="m-closing">부모의 여유와 아이에게 좋은 경험,<br>함께 만들 수 없을까요?</p>
      </div>`;

  // [이름, 강조 여부, [재미, 여유, 가치] 각각 [답, 아쉬움 여부]]
  const compare = [
    ['영상 콘텐츠', false, [['즐거워요', false], ['생겨요', false], ['마음이 찝찝해요', true]]],
    ['부모와 함께 읽기', false, [['즐거워요', false], ['매일은 어려워요', true], ['함께 읽고 대화해요', false]]],
    ['Q-Story', true, [['스스로 즐겨요', false], ['마음 편히 쉬어요', false], ['스스로 묻고 생각해요', false]]],
  ];
  const axes = ['아이의 재미', '부모의 여유', '교육적 가치'];
  s.compare = `<div class="m m-wrap">
        ${head({ chip: 'Q-Story의 독서', title: '부모의 여유와 아이에게 좋은 경험,<br>꼭 둘 중 하나를 선택해야 할까요?', sub: '아이의 재미, 부모의 여유, 교육적 가치. Q-Story는 셋을 함께 생각해요.' })}
        <ul class="m-cards">${compare
          .map(
            ([name, best, rows]) => `<li class="m-card m-compare${best ? ' m-compare--best' : ''}"><h3 class="m-card-title">${name}</h3><dl>${rows
              .map(([v, warn], i) => `<div${warn ? ' class="is-warn"' : ''}><dt>${axes[i]}</dt><dd>${v}</dd></div>`)
              .join('')}</dl></li>`,
          )
          .join('')}</ul>
      </div>`;

  const studies = [
    ['선행연구 01', '더 깊은 이야기 이해', '질문과 피드백이 함께하는 대화형 독서에서 아이들의 이야기 이해도가 더 높게 나타났어요.', 'Xu et al. (2022). Child Development, 93(2), e149–e167.', 'blue'],
    ['선행연구 02', '스스로 질문하는 힘', 'AI 기반의 반복적인 개별 대화 연습에서 아이들의 질문 빈도와 인지적 복잡성이 높게 나타났어요.', 'Zhang et al. (2026). Journal of Applied Developmental Psychology.', 'green'],
  ];
  s.research = `<div class="m m-wrap">
        ${head({ chip: '연구 기반 설계', title: '아이의 질문으로 만드는<br>더 깊은 독서 경험' })}
        <ul class="m-cards">${studies
          .map(([b, t, d, c, tone]) => `<li class="m-card m-card--line-${tone}">${chip(b, tone)}<h3 class="m-card-title">${t}</h3><p class="m-card-body">${d}</p><p class="m-source">${c}</p></li>`)
          .join('')}</ul>
        <div class="m-partners">
          <p class="m-partners-title">전문가와 함께 연구 · 개발 중이에요</p>
          <ul><li><a href="https://www.instagram.com/mesocnf/" target="_blank" rel="noopener noreferrer">연세대학교 아동가족학회 MESO</a></li><li><a href="https://childlab.yonsei.ac.kr/" target="_blank" rel="noopener noreferrer">연세대학교 발달심리 연구실</a></li></ul>
        </div>
      </div>`;

  // 이용 방법: 데스크톱처럼 항목 하나가 펼쳐지고 위 태블릿 그림이 그 항목 화면으로 바뀐다.
  // 데스크톱 아코디언과 같은 번호로 함께 움직인다(main.js). 그림은 mobile-shots.mjs가 상태별로 잘라 둔 것이다.
  const points = [
    ['이야기 속으로 빠져들어요', '흥미로운 소재와 생생한 그림, 음성을 만나며 이야기 속으로 빠져들어 보세요',
      '/assets/mobile/how.webp', 'Q-Story 동화 읽기 화면. 아이가 종이 상자 배 앞에서 웃고 있고 아래에 대사 자막이 나온다'],
    ['큐돌이와 생각을 나눠요', '궁금한 것을 직접 묻고, 큐돌이의 질문에 자신의 경험과 생각을 이야기해요',
      '/assets/mobile/how-2.webp', '큐돌이와 대화하는 화면. 아이가 저 긴 기둥은 뭐냐고 묻고 큐돌이가 종이 배에 세운 돛대라고 답한다'],
    ['이야기 너머로 생각을 넓혀요', '더 알고 싶은 것을 탐구하거나 떠오른 상상을 다양한 활동으로 발전시켜요',
      '/assets/mobile/how-3.webp', '책 읽은 후 활동 고르기 화면. 꼬마 기자단, 오늘은 내가 동화작가, 나만의 로봇 만들기 중 동화작가가 골라져 있다'],
  ];
  s.how = `<div class="m m-wrap">
        ${head({ chip: '이용 방법', tone: 'orange', title: '듣기만 하는 동화에서,<br><em class="m-em--orange">대화하는 동화</em>로', sub: '동화 속 등장인물이 아이의 친구가 되어 함께 이야기하고, 묻고, 대답해요.' })}
        <div class="m-panel m-panel--orange m-how">
          <div class="m-how-shots">${points
            .map(([, , src, alt], i) => `<div class="m-how-shot${i === 0 ? ' is-on' : ''}" data-m-acc-shot="${i}"${i === 0 ? '' : ' aria-hidden="true"'}>${img(src, alt, 622, 370, 'm-shot')}</div>`)
            .join('')}</div>
          <ul class="m-points">${points
            .map(
              ([t, d], i) =>
                `<li class="m-point${i === 0 ? ' is-open' : ''}"><h3 class="m-card-title"><button type="button" class="m-point-btn" data-m-acc-item="${i}" aria-expanded="${i === 0}" aria-controls="m-how-${i}">${t}<span class="m-point-chev" aria-hidden="true"></span></button></h3><p class="m-card-body" id="m-how-${i}"${i === 0 ? '' : ' hidden'}>${d}</p></li>`,
            )
            .join('')}</ul>
          <div class="m-how-foot"><button type="button" class="auto-toggle auto-toggle--m-how" data-auto-toggle aria-pressed="false" aria-label="자동 넘김 멈추기"><span class="auto-toggle-icon" aria-hidden="true"></span></button></div>
        </div>
      </div>`;

  const steps = [
    ['01', '호기심', '이야기 속에서 궁금한 것을 발견해요.', '“왜 그럴까?”', 'yellow'],
    ['02', '대화', '궁금한 것을 묻고 자신의 생각을 나눠요.', '“다른 방법은 없을까?”', 'blue'],
    ['03', '확장', '이야기 너머를 탐구하고 나만의 상상을 펼쳐요.', '“나는 이렇게 생각해!”', 'pink'],
  ];
  s.think = `<div class="m m-wrap">
        ${head({ chip: '교육적 지향점', title: 'AI가 답을 알려주는 시대,<br>스스로 생각하는 아이로.', sub: '호기심에서 시작해 대화로 생각을 넓히고, 탐구와 창작으로 이어지는 독서 경험을 만들어갑니다.' })}
        <ol class="m-cards">${steps
          .map(([n, t, d, q, tone]) => `<li class="m-card m-step m-tone--${tone}"><p class="m-step-no">${n}</p><h3 class="m-card-title">${t}</h3><p class="m-card-body">${d}</p><p class="m-step-quote">${q}</p></li>`)
          .join('')}</ol>
      </div>`;

  s.report = `<div class="m m-wrap">
        ${head({ title: '우리 아이의 독서활동을<br><em class="m-em--blue">리포트</em>로 확인해요', sub: '아이가 무엇을 궁금해하고 어떤 생각을 했는지 짧게 살펴보세요.' })}
        <div class="m-panel m-panel--blue">
          <p class="m-panel-lead">함께 읽어주지 못해도,<br>아이의 생각을 만날 수 있도록</p>
          <p class="m-panel-card">아이가 남긴 질문과 관심사부터 함께 이야기할 후속 질문까지, 하나의 리포트로 만나보세요.</p>
          <ul class="m-pills">${['활동 요약', '관심과 생각', '대화 기록', '후속 질문'].map((t) => `<li>${t}</li>`).join('')}</ul>
          ${img('/assets/mobile/report.webp', '꼬마 기자단 리포트 화면. 아이가 장갑으로 깃발을 만드는 방법을 제안했다는 요약이 보인다', 690, 477, 'm-shot')}
        </div>
      </div>`;

  const benefits = [
    ['아이에게', 'yellow', '즐겁게 읽고,<br>자유롭게 생각하는 시간', ['생생한 그림과 음성으로 이야기에 빠져들어요', '궁금한 것을 묻고 자신의 생각을 나눠요', '동화가 끝나도 탐구하고 상상해요']],
    ['부모에게', 'purple', '나만의 여유와<br>아이를 이해하는 시간', ['아이의 독서 시간에 잠깐의 여유를 가져요', '리포트에서 아이의 생각을 발견해요', '아이의 질문과 창작물을 바탕으로 함께 이야기해요']],
  ];
  s.benefit = `<div class="m m-wrap">
        ${head({ chip: 'Q-Story가 주는 시간', title: '아이에게는 즐거운 독서를,<br>부모에게는 마음 편한 여유를' })}
        <ul class="m-cards">${benefits
          .map(([who, tone, t, items]) => `<li class="m-card m-card--line-${tone}">${chip(who, tone)}<h3 class="m-card-title">${t}</h3><ul class="m-checks m-tone--${tone}">${items.map((x) => `<li>${check}<span>${x}</span></li>`).join('')}</ul></li>`)
          .join('')}</ul>
      </div>`;

  s.start = `<div class="m m-wrap m-cta">
        <h2 class="m-title">우리 아이는 동화 속에서<br>어떤 생각을 펼칠까요?</h2>
        <p class="m-sub">앱 설치나 회원가입 없이, 아이가 직접 질문하고 대화하는 동화를 만나보세요.</p>
        <a class="m-btn m-btn--white" href="#start" data-player-link data-cta-location="start-mobile">무료로 체험하기 →</a>
        <p class="cta-status m-status" data-cta-status aria-live="polite"></p>
        ${img('/assets/figma/cta/79383.webp', '', 328, 300, 'm-cta-img')}
      </div>`;

  s.faq = `<div class="m m-wrap">
        ${head({ title: '자주 묻는 질문', sub: 'Q-story를 시작하기 전, 궁금한 점을 확인해보세요.' })}
        <div class="m-faq faq-list">${faqData
          .map(([q, a], i) => `<details class="m-faq-item"${i === 0 ? ' open' : ''}><summary><span class="m-faq-q" aria-hidden="true">Q</span><span>${q}</span></summary><p>${a}</p></details>`)
          .join('')}</div>
      </div>`;

  s.together = `<div class="m m-wrap">
        ${head({ title: 'Q-Story와 함께할<br>교육·콘텐츠 파트너를 찾습니다.', sub: 'AI 독서 프로그램 도입 및 콘텐츠 공동 제작을 제안합니다.' })}
        <ul class="m-cards">
          <li><a class="m-card m-card--line-blue m-card--link" href="/partner" data-partner-link data-cta-location="together-school-mobile"><h3 class="m-card-title">교육기관 서비스 도입</h3><p class="m-card-body">어린이집·유치원·학원·도서관에서 <strong>AI 인터랙티브 동화로 차별화된 독서 교육</strong>을 시작해 보세요.</p></a></li>
          <li><a class="m-card m-card--line-orange m-card--link" href="/partner" data-partner-link data-cta-location="together-publisher-mobile"><h3 class="m-card-title">출판사·작가 콘텐츠 제휴</h3><p class="m-card-body">원작의 가치를 살려 <strong>아이가 직접 참여하는</strong> 새로운 동화를 함께 만듭니다.</p></a></li>
        </ul>
        <a class="m-btn m-btn--purple" href="/partner" data-partner-link data-cta-location="together-mobile">함께하기 →</a>
      </div>`;

  s.footer = `<div class="m m-wrap m-footer">
        <div class="m-foot-group">
          <h2>회사 정보</h2>
          <p><span>대표: 강지명</span><span>전화번호: <a href="tel:010-7543-6779">010-7543-6779</a></span></p>
        </div>
        <div class="m-foot-group">
          <h2>바로가기</h2>
          <p><a href="#about">Q-story 소개</a><a href="#how">이용방법</a><a href="#faq">FAQ</a><a href="#together">함께하기</a></p>
        </div>
        <div class="m-foot-group">
          <h2>문의하기</h2>
          <p><a href="mailto:qstoryai@gmail.com">qstoryai@gmail.com</a></p>
        </div>
        <p class="m-foot-legal"><button type="button" data-legal="privacy">개인정보처리방침</button><button type="button" data-legal="terms">이용약관</button></p>
        <p class="footer-legal-note m-legal-note" data-legal-note aria-live="polite"></p>
        <p class="m-copy">© <span data-year>2026</span> Q-Story. All rights reserved.</p>
      </div>`;

  return s;
}
