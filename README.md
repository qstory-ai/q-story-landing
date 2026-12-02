# Q-Story 1차 베타 랜딩

6~9세 아이와 보호자가 「헨젤과 그레텔」 한 편을 바로 체험하도록 안내하는 정적 랜딩페이지다. 제품·콘텐츠 표현은 워크스페이스 루트의 `Q-STORY_MASTER_SPEC.md`, 시각 기준은 `03_브랜드디자인/BRAND_GUIDE.md`를 따른다.

로고의 기준 원본은 `public/assets/q-story-logo-source-checker-preview.svg`에 보존했다. 원본에 벡터 도형으로 포함된 회색 체커 무늬는 투명 배경 미리보기용이므로, 실사용 메인 로고 `public/assets/q-story-logo.svg`는 같은 질문책 벡터 형상에서 체커 무늬만 제거한 투명 SVG다.

## 로컬 실행

```bash
cp .env.example .env
npm install
npm run dev
```

무료 체험 버튼은 `VITE_APP_URL`(비우면 https://demo.qstory.ai.kr) 뒤에 `/stories/SLEEP/before`를 붙인 주소로 간다. 회원가입 없이 《나 대신 좀 자 줘!》 읽기 전 활동부터 시작한다.

## 검사와 빌드

```bash
npm test
npm run build
```

`dev`와 `build` 실행 전 원본 표지 이미지·로고에서 화면 크기별 WebP를 자동 생성한다. 생성 위치는 `public/assets/responsive/`이며 Git에는 원본과 생성 스크립트만 보관한다. 원본을 바꾸면 `npm run images:build`로 다시 생성한다. 홈 이미지의 `srcset`·`sizes`와 preload의 `imagesrcset`·`imagesizes`는 서로 일치하도록 유지한다.

글꼴도 `dev`·`build` 전에 `fonts:build`로 생성한다. 현재 시안의 나눔스퀘어라운드·나눔고딕에서 HTML·JS·CSS에 사용된 글자만 WOFF2로 만들고, 주로 쓰는 두 굵기를 동일 도메인에서 먼저 제공한다. 문의 폼에 다른 글자를 입력할 때만 원본 글꼴을 불러온다. 모바일 이미지 7종도 화면 크기에 맞는 WebP를 생성한다. 원본·라이선스·생성 방식은 `resources/fonts/README.md`를 참고한다.

## Vercel

- Root Directory: `.`
- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment Variables: `.env.example` 참고

랜딩과 플레이어를 별도 Vercel 프로젝트로 운영하며 공개 주소는 `qstory.ai.kr`과 `play.qstory.ai.kr`이다. 최종 주소 이전 시 랜딩 CTA·플레이어 마이크 권한·same-origin API proxy를 함께 재검증한다.

개발자 인수인계와 Vercel 재연결 절차는 `docs/DEVELOPER_HANDOFF.md`를 따른다.
