# Q-Story 랜딩 개발·배포 인수인계

## 1. 저장소의 역할

이 저장소는 `https://qstory.ai.kr` 랜딩페이지의 소스다. Vite 기반의 정적 사이트이며, 랜딩 CTA에서 가명 `session_id`와 `traffic_type`을 붙여 별도 플레이어로 이동한다. 랜딩 노출과 CTA 클릭 이벤트는 Supabase Edge Function으로 전송한다.

- 엔트리: `index.html`, `src/main.js`, `src/styles.css`
- 정적 자산: `public/assets/`
- 동작 검사: `tests/landing.test.mjs`
- Vercel 설정: `vercel.json`
- 제품 계약 정본: 메인 플레이어 저장소의 `Q-STORY_MASTER_SPEC.md`

## 2. Vercel 프로젝트 설정

GitHub에서 이 저장소를 Import한 뒤 다음처럼 설정한다.

| 항목 | 값 |
|---|---|
| Framework Preset | Vite |
| Root Directory | `.` |
| Install Command | `npm install` 기본값 |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Production Branch | `main` |

## 3. 환경변수

다음 세 개를 Vercel의 Production·Preview·Development 환경에 등록한다. 이 값들은 Vite 브라우저 번들에 노출되는 공개 설정이며 비밀 API 키가 아니다.

```dotenv
VITE_PLAYER_URL=https://play.qstory.ai.kr
VITE_ANALYTICS_URL=https://iruxvajkmtzkxzjckixn.supabase.co/functions/v1/beta-events
VITE_LANDING_RELEASE=tracking-v2-20260811
```

`VITE_PLAYER_URL` 뒤에는 랜딩 코드가 `session_id`와 `traffic_type`을 자동으로 붙인다. 현재 운영 플레이어의 `/stories/hansel-gretel` 경로는 공개 배포에서 404이므로, 해당 라우트를 플레이어에 먼저 배포·검증하기 전에는 루트 주소를 유지한다.

## 4. QR 고정 규칙

이미 인쇄된 대표 QR에 저장된 주소는 다음과 같다.

```text
https://qstory.ai.kr/qr
```

- QR 이미지는 재생성하지 않는다.
- `qstory.ai.kr` 도메인과 `/qr` 경로를 계속 보존한다.
- `vercel.json`의 `/qr` → `/` 임시 리다이렉트(307) 규칙을 삭제하지 않는다.
- 나중에 QR의 도착지를 바꾸려면 QR을 다시 인쇄하지 말고 `/qr` 리다이렉트의 `destination`만 수정한다.
- `/qr?utm_source=...` 형태의 유입 정보가 있을 때는 Vercel 리다이렉트가 쿼리를 보존하는지 Preview에서 확인한다.

## 5. 배포 절차

1. 새 공용 Vercel 프로젝트에 이 GitHub 저장소를 Import한다.
2. 위 환경변수 세 개를 등록한다.
3. Preview를 배포한 뒤 랜딩 홈, CTA, 이벤트 전송, `/qr` 307을 확인한다.
4. 기존 개인 Vercel 프로젝트에서 도메인 연결을 해제한 뒤 새 프로젝트에 다음 도메인을 연결한다.
   - `qstory.ai.kr`
   - `www.qstory.ai.kr`
   - `beta.qstory.ai.kr`
   - `start.qstory.ai.kr`
5. Production 배포 후 아래 검증을 통과한다.

## 6. 이전 후 필수 검증

```bash
npm install
npm test
npm run build
```

- `https://qstory.ai.kr` HTTP 200과 랜딩 화면
- `https://qstory.ai.kr/qr` HTTP 307 → `/` → 200
- 네 곳의 무료 체험 CTA가 `https://play.qstory.ai.kr/?session_id=...&traffic_type=beta`로 이동
- 랜딩 이벤트 전송 실패가 체험 이동을 막지 않음
- 모바일 360px와 데스크톱 1440px에서 주요 문구·CTA 겹침 없음

## 7. 롤백

이전이 완료될 때까지 기존 Vercel 프로젝트 `qstory-beta-landing`은 삭제하지 않는다. 새 배포에 문제가 있으면 도메인을 기존 정상 배포로 다시 연결한다. 도메인 등록업체의 DNS 레코드나 네임서버는 이 Vercel 프로젝트 이전 작업에서 삭제·변경하지 않는다.

## 8. 검색 노출 운영

- 공식 대표 주소는 `https://qstory.ai.kr/`이다. `www.qstory.ai.kr` 요청은 경로와 유입 쿼리를 유지해 대표 도메인으로 308 이동한다. 기존 `/qr`의 307과 UTM 규칙은 유지한다.
- 홈과 협업 문의 페이지는 각자의 canonical URL을 가진다. 주소에 UTM이나 세션 값이 있어도 canonical에는 포함하지 않는다.
- 한글 이름 `큐스토리`와 영문 이름 `Q-Story`를 제목·본문·로고 대체 텍스트에 함께 사용한다. 홈의 `WebSite`·`Organization` JSON-LD는 실제 브랜드명, 연락처, 공식 인스타그램을 설명한다.
- `public/robots.txt`는 크롤링을 허용하고 `https://qstory.ai.kr/sitemap.xml`을 안내한다. 사이트맵에는 공개 페이지 `/`와 `/partner`만 포함한다. 새 공개 페이지를 추가할 때 canonical과 사이트맵을 함께 갱신한다. QR·UTM·앱 로그인 URL은 넣지 않는다.
- 메타 정보와 구조화 데이터는 정적 HTML에 포함한다. 검색엔진이 자바스크립트를 실행해야만 읽을 수 있는 방식으로 옮기지 않는다.

### Search Console에서 확인할 항목

아래 항목은 사이트 소유 권한이 있는 Google 계정에서 진행한다. 코드 배포만으로 Search Console 등록이나 색인 생성 요청이 완료되지는 않는다.

1. [Google Search Console](https://search.google.com/search-console)에 `qstory.ai.kr` 도메인 속성이 있는지 확인한다. 없다면 등록 후 안내받은 DNS TXT로 소유권을 확인한다. 또는 `https://qstory.ai.kr/` URL 접두어 속성을 사용하고 제공된 HTML 파일/메타 태그로 확인한다. 확인 값은 Google이 발급한 실제 값만 사용한다.
2. Sitemaps에서 `https://qstory.ai.kr/sitemap.xml`을 제출하고 처리 결과를 확인한다. robots.txt를 통한 발견은 가능하지만 Search Console 제출 상태와는 별개다.
3. URL 검사에서 홈과 `/partner`의 실제 URL을 테스트하고 색인 생성을 요청한다. Google이 선택한 대표 URL도 확인한다.
4. 실적에서 `큐스토리`, `Q-Story`, `QStory` 검색어의 노출·클릭과 공식 도메인 유입을 확인한다. 제목·사이트 이름과 순위 반영 시점은 Google의 재수집·색인 처리에 따라 달라진다.

배포 후 홈·협업 문의·robots·사이트맵·공유 이미지가 200인지, www의 경로/쿼리 보존과 QR의 307이 유지되는지 확인한다. 존재하지 않는 경로는 404를 반환해야 한다.

참고: [Google 사이트 이름](https://developers.google.com/search/docs/appearance/site-names), [제목 링크](https://developers.google.com/search/docs/appearance/title-link), [대표 URL](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [사이트맵 제출](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).
