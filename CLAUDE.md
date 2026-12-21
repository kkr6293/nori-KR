# CLAUDE.md — 놀이(Nori)

한국을 여행하는 외국인을 위한 여행지·행사 정보 플랫폼. 팀 10X, 1차 MVP 중간 발표 2027.01.06.

전체 기획은 [docs/기획서.md](docs/기획서.md)에 있다. 1차 MVP 카드(1~10번)별 완료 기준과 구현 현황은 [docs/1차MVP.md](docs/1차MVP.md)에 있다. 작업 전에 해당 요구사항(ID)을 먼저 읽는다.

## 현재 단계

- 기획 검토 초안 단계다. 기술 스택은 [docs/기술스택.md](docs/기술스택.md)를 따르며, 실제 레포 설정은 아직 만들어지지 않았다.
- 코드나 설정 파일이 생기면 그 내용이 이 문서보다 우선한다. 불일치하면 사용자에게 보고한다.

## 기술 스택

상세는 [docs/기술스택.md](docs/기술스택.md).

- pnpm 워크스페이스(`apps/*`, `packages/*`) + Turborepo. 루트에서 `pnpm dev`, `pnpm build`
- TypeScript 7
- 백엔드: NestJS, 포트 4000. Nest CLI 대신 `tsc` + `node`로 빌드·실행
- 프론트: Next.js App Router, `src/`, 포트 3000. **Tailwind 쓰지 않음**
- DB: PostgreSQL 17 (Docker Compose, 호스트 포트 5433)
- ORM: Prisma 8 RC, `contract.prisma`
- API: GraphQL(NestJS GraphQL 모듈), 프론트 타입은 GraphQL Code Generator로 생성
- 린트·포맷: oxlint + Prettier. **ESLint 쓰지 않음**
- 컨테이너: 앱별 Dockerfile + Docker Compose
- 배포: AWS ECR/ECS(이중화), 인프라는 Pulumi 코드로 관리
- 위 목록에 없는 도구나 라이브러리를 임의로 추가하지 않는다. 필요하면 제안으로 남긴다.

## 데이터 모델

Content(여행지·행사) / User(Google 회원) / Comment 3개 테이블. 상세는 [docs/데이터모델.md](docs/데이터모델.md).

- 스키마 원본은 `apps/api/src/prisma/contract.prisma`. `contract.json`, `contract.d.ts`는 생성 파일이라 직접 수정하지 않는다.
- Prisma 8은 기존 Prisma와 문법·API가 다르다. 쿼리는 `db.orm.public.<Model>`, 스키마 변경 후에는 `pnpm prisma:emit`을 실행한다. 작업 전에 `apps/api/node_modules/@prisma/orm-postgres/skills/prisma-8/SKILL.md`를 먼저 읽는다.
- 행사 상태(예정/진행 중/종료)는 DB에 저장하지 않고 KST 날짜로 계산한다.
- 로컬 DB 변경은 `prisma db update`, 샘플 데이터는 `pnpm db:seed`. DB를 초기화(reset/drop)하지 않는다.

## 데이터 수집

TourAPI 국문 서비스에서 여행지·행사를 가져온다. 상세와 호출 한도는 [docs/데이터모델.md](docs/데이터모델.md)의 "TourAPI 수집", 코드는 `apps/api/src/tourapi`.

- 실행은 `pnpm --filter api sync:tourapi`. 인증키(`TOURAPI_KEY`)는 `apps/api/env/.env.development`에만 둔다.
- **하루 1,000회 한도가 있다.** 상세 조회(설명·홈페이지·이용 정보)는 `DETAIL_BUDGET`(기본 600회)만큼만 하고 나머지는 다음 실행으로 넘어간다. 함부로 전체 재수집하지 않는다.
- 영문은 영문 서비스(`EngService2`)에서 제목·주소·시·도만 채운다(좌표+국문 이름이 맞을 때만 연결). 영문 설명(`overviewEn`)은 **Gemini API로 자동 번역**한다(2026-12-18 추가, 팀 합의 전). 수집 스크립트 끝에서 `GEMINI_API_KEY`가 있을 때만 돌고(없으면 건너뜀), 예정·진행 중 행사 → 이미지 있는 여행지 순서로 `TRANSLATE_BUDGET`(기본 40)번 호출 안에서 묶어서 번역한다. 한도에 걸리면 멈추고 다음 실행에 이어간다. 키는 환경변수로만 둔다. 상세는 [docs/데이터모델.md](docs/데이터모델.md)의 "설명 영어 번역".
- 정기 실행은 스케줄러가 `node dist/scripts/sync-tourapi.js`를 부르는 방식이다(04:00 KST = 19:00 UTC). 스크립트 쪽(중복 실행 방지 락, 실패 시 종료 코드 1·JSON 로그·웹훅 알림)은 2026-12-18에 만들었고, **스케줄러 자체는 배포 방식(3번 카드)이 정해져야 연결한다.** 자세한 내용은 [docs/데이터모델.md](docs/데이터모델.md)의 "정기 실행".

## 조회 API

GraphQL `contents`(목록·검색·더 보기)와 `content`(상세). 규칙과 쿼리 예시는 [docs/조회API.md](docs/조회API.md), 코드는 `apps/api/src/contents`.

- 지역(`regions`, 국문 시·도 이름)·기간(`from`/`to`, 행사만) 필터를 선택 인자로 더했다(2026-12-17, 팀 합의 전 추가라 확인 필요). 지역별 개수는 `contentRegionCounts`로 가져온다. 가격은 원본에 없어 필터가 없다.
- 상세 이미지 목록은 `contentImages(id)`(2026-12-18 추가, 팀 합의 전, 이제 `{url, kogl}` 목록이라 이미지마다 공공누리 유형이 붙는다). 상세를 열 때 TourAPI `detailImage2`를 1회 부르고 6시간 기억한다(한도를 같이 쓰므로 주의, 실패하면 대표 이미지만).
- 이용 시간·요금·쉬는 날·홈페이지(`useTimeKo`·`useFeeKo`·`restDateKo`·`homepage`)를 수집해 상세에 보여 준다(2026-12-18 추가, 팀 합의 전, 국문 원문 그대로). 수집은 `detailIntro2`를 항목당 1회 더 부르므로 **`DETAIL_BUDGET`은 이제 호출 수**다.
- 사라진(비공개) 콘텐츠의 상세 주소는 `contentRemoved(id, category)`(2026-12-18 추가, 팀 합의 전)로 알아내 "no longer available" 안내를 보여 준다. 없는 ID는 일반 404.
- 종료 행사는 기본 목록에서 제외(`status: ENDED`로만 조회). 팀 확정 전 임시 정책이다.
- 행사 상태 계산(`event-status.ts`)은 순수 함수다. 날짜 규칙을 바꾸면 `test/unit`도 함께 고친다.
- 테스트는 `pnpm --filter api test`. `env/.env.test`가 없으면 vitest가 시작되지 않는다.

## 댓글과 로그인

상세 댓글(조회·작성·삭제)과 Google 로그인(토큰 방식)은 구현됐다. 규칙은 [docs/조회API.md](docs/조회API.md)의 "댓글"·"로그인" 절. 실제 Google 로그인(동의 화면 → 상세 복귀 → 댓글 작성)은 로컬에서 확인했다(2026-12-18, 테스트 상태 클라이언트라 등록한 테스트 사용자만 로그인된다). 배포 주소의 리디렉션 URI와 앱 게시 상태는 배포 때 정한다.

- 시연용 댓글은 `pnpm --filter api db:seed:comments`로 넣는다(기존 데이터를 지우지 않고 가짜 회원 8명과 기본 댓글 15건을 추가, 여러 번 실행해도 중복 없음). `COMMENT_TARGET_IDS=id,id,… COMMENTS_PER_CARD=9`를 함께 주면 그 콘텐츠들을 카드마다 댓글 9개가 되도록 모자란 만큼만 채운다(2026-12-21, 목록 첫 화면 행사 12개에 적용). 전체 초기화인 `db:seed`와 다르다.
- 삭제는 작성자 본인 또는 관리자만. **수정은 작성자 본인만**(관리자도 남의 댓글은 못 고침, 2026-12-18 추가, Notion 5번 카드의 확정 규칙). 수정한 댓글에는 "(edited)"가 붙는다. 내용이 그대로면 수정으로 치지 않는다.
- 로그인: 전용 화면 `/login`(왼쪽 사진, 오른쪽 Google 버튼) → 웹이 Google 동의 화면 → 콜백에서 API `loginWithGoogle`로 토큰을 받아 httpOnly 쿠키(`nori_token`)에 저장하고, API 요청에 `Authorization: Bearer`로 보낸다. 코드는 API `apps/api/src/auth`, 웹 `app/auth/google`·`proxy.ts`·`lib/viewer.ts`·`features/auth`.
- AUTH-04(로그인 근처 공개 정보 안내)는 현재 화면에 없다. 1차에서 넣을지 팀 확인 전까지 보류(2026-12-18). 문구는 `features/auth/public-notice.ts`에 남겨 두었다.
- 클라이언트 ID·비밀값과 토큰 서명 비밀값은 환경변수로만 둔다(채팅·코드·문서에 적지 않는다).
- 개발 전용 임시 사용자(`x-dev-user-id` 헤더, `DEV_COMMENT_USER_ID`)는 웹에 `GOOGLE_CLIENT_ID`가 없는 개발 환경에서만 동작하고 운영에서는 항상 무시된다.
- GraphQL 리졸버에서 던진 예외는 `AllExceptionsFilter`가 `extensions.code`(`UNAUTHENTICATED`, `FORBIDDEN`, `NOT_FOUND`, `BAD_REQUEST`)로 바꿔 준다.

## 웹 화면

메인(`/`, 2026-12-21에 다시 만든 배너 + 베스트 축제), 행사 목록(`/events`), 여행지 목록(`/places`), 상세(`/events/[id]`, `/places/[id]`). 구조와 주의점은 [docs/웹화면.md](docs/웹화면.md), 코드는 `apps/web/src`.

- Next.js는 기존 버전과 다르다(`cacheComponents`). 작업 전에 `apps/web/node_modules/next/dist/docs/`를 읽고, 요청 시점 값(`searchParams`, `params`, API 호출)은 `<Suspense>` 안쪽에서 읽는다.
- GraphQL 쿼리를 바꾸면 API를 띄운 상태에서 `pnpm graphql-codegen`(apps/web)을 실행한다. `src/gql`은 생성물이라 직접 수정하지 않는다.
- 지도는 임시로 키 없는 구글지도 임베드다(비공식 주소라 바뀔 수 있음, 공급자 미확정, `LocationMap.tsx`·`map-url.ts`만 교체하면 됨). 한국 범위 밖 좌표는 숨긴다.
- 스타일은 vanilla-extract. 색·간격은 `styles/tokens.css.ts`의 임시 토큰을, 버튼·뱃지는 `components/ui.css.ts`를 쓴다. 디자인 원칙은 [docs/웹화면.md](docs/웹화면.md)의 "디자인 원칙".
- 외부 디자인 시스템(토스 TDS 등)의 컴포넌트·값·아이콘은 라이선스상 가져오지 않는다. 구조와 원칙만 참고한다.

## 서비스 요약

- 카테고리 2개: **여행지**(상시), **행사**(시작·종료일 있음)
- 행사 목록은 `/events`이다. `/`는 2026-12-18에 메인 페이지를 없애고 `/events`로 보냈다가(첫 화면이 행사 목록이던 `docs/기획서.md`와 같아짐), **2026-12-21에 요청으로 메인 페이지를 다시 만들었다**(전체 화면 배너 + 베스트 축제 4개, 예전 구현을 git 기록에서 복원). 기획서의 "첫 화면은 행사 목록"과 달라져 팀 확인이 필요하다.
- 데이터: TourAPI 단일 소스, 전국, 여행지 유형 12/14. 행사와 여행지는 서로 연결하지 않는다.
- UI·데이터는 영어를 지원한다.
- 로그인: Google만 지원, 이메일 가입 없음.
- 역할: 방문자(조회만), 회원(댓글 작성), 관리자(모든 댓글 삭제, DB로 지정).
- 핵심 시연: 행사 목록 → 탐색 → 검색 → 상세 → Google 로그인 → 상세 복귀 → 댓글 작성

## 도메인 규칙

- 시간대는 KST. 행사는 종료일 다음 날 0시부터 "종료". 종료일이 없으면 시작일 하루만 진행.
- 행사 목록 정렬: 진행 중 우선, 다음 시작일이 가까운 순. 여행지 목록: 이미지 보유 우선, 최근 수정순.
- 회원 저장 정보는 Google ID, 이메일, 표시 이름, 프로필 사진 URL뿐이다. 로그인 유지는 30일이며 이용 시 연장한다. 방식은 토큰으로 결정·구현(2026-12-16, 세부는 `docs/기획서.md` 11장).
- 탈퇴하면 계정, 개인정보, 본인 댓글을 삭제한다. API(`deleteAccount`)는 있으나 **화면의 Delete account 버튼은 2026-12-18에 뺐다**(실수 방지, 나중에 다시 구현).
- TourAPI에서 사라진 콘텐츠는 비공개 처리한다.

## 범위 규칙

- 1차 범위 밖: 이메일 가입, 별도 랜딩, KOPIS·민간 API, 여행지-행사 연결, 여행 일정, 독립 커뮤니티, 실시간 채팅.
- 미확정(1차 필수로 가정 금지): 댓글 좋아요·조회수, 날씨, 길 안내, 별도 프로필 페이지, 지도 범위.
- 승인된 범위를 임의로 바꾸거나 불명확한 기능을 추가하지 않는다. 필요하면 변경 제안으로 남긴다.
- 공통 계약(DB 스키마, API, 인증, 디자인, 비용) 변경은 코드로 먼저 바꾸지 말고 팀 합의를 거친다.

## 작업 지침

- 맡은 카드와 `docs/기획서.md`의 해당 요구사항 ID, 공통 계약(CT-xx)부터 확인한다.
- 다른 담당자의 파일과 문서는 수정하지 않는다. 공유 계약 변경은 제안으로 남긴다.
- 수정 전에 영향 범위를 확인하고, 수정 후 테스트와 문서의 일치를 검증한다.
- 문서와 코드 실행 결과가 다르면 불일치를 보고한다.
- 구현 완료는 테스트·PR·시연 근거로만 판정한다. 근거 없이 완료로 표시하지 않는다.
- 비밀값, API 키, 개인정보를 코드·문서·채팅에 기록하지 않는다. 환경변수 예시 파일에는 더미 값만 쓴다.
- 외부 서비스 생성, 결제, 배포는 팀 승인 후에만 진행한다.
- 디자인은 모바일 우선이며 공통 카드·탭·토큰을 재사용한다(DESIGN.md가 생기면 따른다).

## 컨벤션

- 사용자 대상 문구는 영어, 팀 문서와 커밋 설명은 한국어를 기본으로 한다.
- 기능 단위로 요구사항 ID(예: AUTH-01, DISC-02)를 커밋·PR 설명에 적는다.
- 새 결정이 기존 결정과 충돌하면 덮어쓰지 말고 기존 결정과 새 결정, 적용 시점을 기록한다.

## 열린 질문

컨벤션, 지도 공급자, AWS 구성(ECS/EC2), 종료 행사 노출 정책, 정식 1차 마감일은 미정이다. 목록은 `docs/기획서.md` 8장을 따른다.
