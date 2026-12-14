# 놀이(Nori) — 웹 화면

구현: [apps/web/src](../apps/web/src). 기획서 DISC-02~05, DETAIL-01~02, UI-01에 해당하는 **초안**이다.

## 화면

| 경로           | 화면                | 비고                     |
| -------------- | ------------------- | ------------------------ |
| `/`            | 행사 목록 (첫 화면) | 별도 랜딩 없음           |
| `/places`      | 여행지 목록         |                          |
| `/events/[id]` | 행사 상세           | 다른 카테고리의 ID는 404 |
| `/places/[id]` | 여행지 상세         |                          |

- **목록:** 검색창(제목·시·도), 행사 상태 필터(Current & upcoming / Ongoing / Upcoming / Ended), 카드 그리드, "Show more".
- **카드:** 대표 이미지(없으면 "No image"), 상태 배지, 영문 제목, 기간, 시·도.
- **상세:** 이미지, 영문 제목과 국문 제목, 상태·기간·지역·주소, 지도 링크, 설명.
- **댓글:** 상세 하단에 목록(최신순 10개), "Show more comments", 작성 폼, 본인·관리자 댓글의 Delete 버튼이 있다. 작성·삭제 후에는 새로고침 없이 목록과 개수가 갱신된다.
- 영문 데이터가 없으면 국문으로 대체해서 보여 준다.
- 검색과 필터는 URL 쿼리(`?q=`, `?status=`)로 표현해서 링크 공유와 뒤로 가기가 된다.
- "Show more"는 Server Action(`loadMoreContents`)으로 다음 12건을 이어서 받는다.

## 구조

```
src/
├── app/                      라우트 (page.tsx는 얇게, 화면은 features에서)
├── components/               Header, ContentCard (공용)
├── features/contents/        목록·상세 화면, GraphQL 문서, 데이터 호출, 날짜 포맷
├── gql/                      코드젠 생성물 (직접 수정 금지)
├── lib/graphql.ts            GraphQL 클라이언트
└── styles/                   디자인 토큰(tokens.css.ts), 전역 스타일
```

- 스타일은 vanilla-extract(`*.css.ts`)를 쓴다. Tailwind는 쓰지 않는다.
- 색상·간격 등은 `styles/tokens.css.ts`의 **임시 토큰**이다. 공통 디자인 시스템이 확정되면 이 파일을 교체한다.

## GraphQL 타입 생성

API가 `localhost:4000`에서 실행 중일 때 `apps/web`에서 실행한다.

```bash
pnpm graphql-codegen
```

쿼리를 추가·수정하면 다시 실행해야 `src/gql`이 갱신된다. 생성된 enum은 런타임 값이 아니라 문자열 유니온(`'EVENT' | 'PLACE'`)이다.

## Next.js 주의점

이 프로젝트는 `cacheComponents`가 켜져 있다. 작업 전에 `apps/web/node_modules/next/dist/docs/`를 확인한다.

- `searchParams`, `params`, API 호출처럼 요청 시점에 정해지는 값은 `<Suspense>` 안쪽 컴포넌트에서 읽는다. 페이지 최상위에서 읽으면 빌드가 막힌다.
- 없는 ID에서 `notFound()`를 부르면 404 화면과 `noindex`는 나오지만 **HTTP 상태 코드는 200**이다. 스트리밍 응답은 헤더가 먼저 나가기 때문이다. 검색 엔진 노출(OPS-02)을 다룰 때 다시 검토한다.

## 아직 없는 것

- 로그인 버튼과 로그인 후 상세로 복귀. 로그인 전에는 댓글 폼이 비활성화되고 안내 문구만 나온다.
- **지도:** 상세 하단 "Location"에 OpenStreetMap 임베드(`LocationMap.tsx`, `map-url.ts`)를 보여 주고 Google Maps 링크를 함께 둔다. **공급자는 팀 확정 전이라 키와 라이브러리가 필요 없는 임시 방식이다.** 확정되면 `LocationMap.tsx`만 바꾸면 된다. 좌표가 없거나 한국 범위(위도 32~39.5, 경도 123.5~132.5) 밖이면 지도 섹션을 그리지 않는다(원본에 필리핀 해상 좌표 등 오류 데이터가 약 15건 있다). 임베드는 `bbox` 값으로 중심과 확대 수준을 정하므로 확대·이동은 지도 안에서 한다.
- 이미지: 호스트가 확정되지 않아 `next/image` 대신 기본 `<img>`를 쓴다.
- 디자인: 기준 화면과 공통 디자인 시스템 전. 태블릿·폴더블 대응은 하지 않았다.
- 메타데이터: 상세 페이지별 제목·OG 정보는 없다.
- 브라우저 자동 테스트는 없다. 동작은 수동으로 확인했다.

## 댓글 확인용 임시 사용자

로그인이 없어서 댓글 작성·삭제를 시험하려면 `apps/web/.env.local`에 현재 회원을 지정한다. (gitignore 대상, 개발 환경에서만 동작)

```
DEV_COMMENT_USER_ID=2
```

- 회원 ID는 `pnpm --filter api db:seed` 결과 기준으로 1이 관리자, 2가 일반 회원이다. 설정을 지우면 비로그인 상태가 된다.
- 변경 후에는 웹 개발 서버를 다시 시작한다.
