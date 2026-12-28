> 2026-12-28에 [조회API.md](../조회API.md)를 짧게 정리하기 전의 원문이다. 결정이 바뀐 과정과 세부 수치를 찾을 때만 본다. 현재 상태와 다를 수 있다.

# 놀이(Nori) — 조회 API (GraphQL)

엔드포인트: `POST http://localhost:4000/api/graphql`

구현: [apps/api/src/contents](../../apps/api/src/contents). 기획서 CT-02(조회 API), DISC-02~05, DETAIL-01에 해당하는 **초안**이다.

## 쿼리

### contents — 여행지·행사 목록

```graphql
query {
  contents(
    category: EVENT # 필수. EVENT | PLACE
    q: "festival" # 선택. 제목·시·도(국문/영문) 부분 검색, 대소문자 무시
    status: ONGOING # 선택. 행사만. UPCOMING | ONGOING | ENDED
    regions: ["서울특별시", "부산광역시"] # 선택. 국문 시·도 이름, 하나라도 맞으면 포함
    from: "2027-01-01" # 선택. 행사만. 기간 시작(YYYY-MM-DD)
    to: "2027-01-31" # 선택. 행사만. 기간 끝(YYYY-MM-DD)
    limit: 20 # 선택. 기본 20, 최대 50
    offset: 0 # 선택. 기본 0
  ) {
    totalCount
    hasMore
    items {
      id
      category
      titleKo
      titleEn
      regionEn
      imageUrl
      startDate
      endDate
      status
    }
  }
}
```

**더 보기:** `hasMore`가 true면 `offset`을 지금까지 받은 `items` 개수만큼 늘려서 다시 요청한다.

### content — 상세

```graphql
query {
  content(id: 1) {
    id
    category
    titleEn
    overviewEn
    addressEn
    homepage # 공식 홈페이지(없으면 null)
    useTimeKo # 이용 시간 원문(행사는 공연 시간)
    useFeeKo # 요금 원문
    restDateKo # 쉬는 날 원문(행사는 없음)
    latitude
    longitude
    imageUrl
    status
  }
}
```

없는 ID, 비공개 콘텐츠는 `null`이다.

### contentRemoved — 사라진(비공개) 콘텐츠인지 (2026-12-18 추가, 팀 합의 전)

```graphql
query {
  contentRemoved(id: 1, category: EVENT)
}
```

- `content`는 없는 ID와 비공개를 모두 `null`로 주므로, 웹이 상세에서 "더 이상 제공되지 않음" 안내와 일반 404를 가르려고 쓴다.
- 비공개이고 카테고리가 맞을 때만 `true`다. 없는 ID와 다른 카테고리의 ID는 `false`(일반 404). 비공개 콘텐츠의 내용은 돌려주지 않는다.

### contentImages — 상세 이미지 목록 (2026-12-18 추가, 팀 합의 전)

```graphql
{
  contentImages(id: 16138) {
    url
    kogl # 공공누리 유형 1~4, 모르면 null
  }
}
```

- 대표 이미지(DB `imageUrl`)가 맨 앞이고, 뒤에 TourAPI 이미지 조회(`detailImage2`, 원본 주소)의 추가 이미지가 이어진다. 같은 파일 이름은 한 번만 넣고 최대 10장이다.
- **상세를 열 때 TourAPI를 1회 호출한다**(하루 1,000회 한도와 같은 한도를 쓴다). 결과는 서버 메모리에 6시간 기억해(최대 500건) 같은 상세를 다시 열어도 호출하지 않는다. 재시작하면 사라진다.
- 인증키가 없거나 호출이 실패하면 오류 대신 대표 이미지만(없으면 빈 목록) 돌려준다. 없는·비공개 콘텐츠는 빈 목록이다.
- 이미지마다 공공누리(KOGL) 유형(`kogl`)이 붙는다. 추가 이미지는 `detailImage2`의 `cpyrhtDivCd`(Type1~4 → 1~4)를 쓰고, 대표 이미지는 DB `imageKogl`(수집 때 `detailCommon2`에서 저장, 0은 "확인했지만 유형 없음")을 쓴다. 아직 모르는 대표 이미지는 상세를 열 때 `detailCommon2`를 1회 불러 알아내 `imageKogl`에 적는다.
- 이미지 목록 자체는 DB에 저장하지 않는다. 코드는 `apps/api/src/contents/content-images.service.ts`.

## 댓글

상세 페이지의 댓글이다. 조회는 누구나, 작성은 회원만 할 수 있다.

```graphql
query {
  comments(contentId: 1, limit: 10, offset: 0) {
    totalCount
    hasMore
    items {
      id
      body
      createdAt
      canDelete # 요청한 사용자가 지울 수 있는지(본인 또는 관리자)
      canEdit # 요청한 사용자가 고칠 수 있는지(작성자 본인만)
      edited # 작성 뒤에 수정된 댓글인지("(edited)" 표시용)
      author {
        displayName
        pictureUrl
      }
    }
  }
}

mutation {
  createComment(contentId: 1, body: "Great place!") {
    id
    body
    canDelete
  }
}
mutation {
  updateComment(id: 1, body: "Great place, go early!") {
    id
    body
    edited
  }
}
mutation {
  deleteComment(id: 1)
}
```

| 규칙      | 내용                                                                                                                                         |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| 조회      | 비로그인 가능. 최신순, 기본 10개(최대 50). 비공개·없는 콘텐츠는 빈 목록                                                                      |
| 작성      | 회원만. 앞뒤 공백 제거 후 1~500자. 비공개·없는 콘텐츠는 `NOT_FOUND`                                                                          |
| 삭제      | **작성자 본인 또는 관리자.** 그 외는 `FORBIDDEN`                                                                                             |
| 수정      | **작성자 본인만**(관리자도 남의 댓글은 `FORBIDDEN`). 작성과 같은 검증(1~500자). 내용이 그대로면 수정으로 치지 않는다. 수정하면 `edited=true` |
| 공개 정보 | 작성자의 표시 이름과 사진 URL만. 이메일은 노출하지 않는다                                                                                    |

오류는 `extensions.code`로 구분한다: `UNAUTHENTICATED`(로그인 필요), `FORBIDDEN`, `NOT_FOUND`, `BAD_REQUEST`(내용 검증 실패).

## 로그인 (Google, 토큰 방식)

Google 로그인은 구현됐다. 결정 기록은 [기획서.md 11장](../기획서.md). 로컬에서 실제 Google 로그인까지 확인했다(2026-12-18). 클라이언트 ID·시크릿은 환경변수로만 둔다(아래 "설정").

| 작업    | GraphQL                              | 설명                                                                                                        |
| ------- | ------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 내 정보 | `me`                                 | 비로그인이면 `null`. `id`, `displayName`, `pictureUrl`, `isAdmin`, `renewedToken`(갱신할 때가 됐을 때만 값) |
| 로그인  | `loginWithGoogle(code, redirectUri)` | Google 인가 코드를 서버에서 Google에 확인하고, 회원을 만들거나 갱신한 뒤 토큰을 돌려준다                    |
| 탈퇴    | `deleteAccount`                      | 로그인 필요. 회원 정보와 본인 댓글을 삭제(외래키 cascade)한다. 같은 토큰은 바로 무효가 된다                 |

- **토큰:** `Authorization: Bearer <토큰>`. HS256으로 서명한 값(`apps/api/src/auth/token.ts`, 새 라이브러리 없이 `node:crypto`)이고 회원 ID와 발급·만료 시각만 담는다. 유효 기간 30일.
- **요청마다 DB 확인:** 토큰이 유효해도 회원이 아직 있는지, 역할이 무엇인지 DB에서 다시 읽는다. 그래서 탈퇴·관리자 지정이 바로 반영된다.
- **"이용 시 30일 연장":** 발급 후 하루가 지난 토큰으로 `me`를 부르면 새 토큰(`renewedToken`)을 준다. 웹 `proxy.ts`가 하루에 한 번 받아 쿠키를 바꾼다.
- **저장 정보:** Google ID, 이메일, 표시 이름, 프로필 사진 URL뿐이다(`me`와 댓글에는 이메일을 내보내지 않는다).
- **Google 응답 확인:** 코드 교환 응답의 `id_token`에서 발급 대상(aud)·발급자(iss)·만료·이메일 확인 여부를 검사한다. Google 서버에서 TLS로 직접 받은 값이라 서명 검증은 생략한다(Google 문서 기준).
- **한계(알아둘 것):** 토큰 방식이라 **로그아웃해도 이미 발급된 토큰은 만료 전까지 유효**하다(브라우저에서는 쿠키가 지워진다). 탈퇴는 회원 존재를 매번 확인하므로 즉시 무효다. 토큰을 훔친 사람을 강제로 로그아웃시키려면 리프레시 토큰 DB 저장 같은 장치가 더 필요하다(미정).

### 설정 (환경변수)

| 위치                            | 변수                                       | 설명                                                                      |
| ------------------------------- | ------------------------------------------ | ------------------------------------------------------------------------- |
| `apps/api/env/.env.development` | `AUTH_TOKEN_SECRET`                        | 토큰 서명용 32자 이상 무작위 값. 로컬은 생성해 둠(`openssl rand -hex 32`) |
| `apps/api/env/.env.development` | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google Cloud Console에서 발급. 비밀값은 API에만 둔다                      |
| `apps/web/.env.local`           | `GOOGLE_CLIENT_ID`                         | 같은 클라이언트 ID(공개 값). 동의 화면 주소를 만들 때 쓴다                |
| `apps/web/.env.local`           | `APP_ORIGIN`(선택)                         | 사이트 주소. 프록시 뒤에서 주소가 달라질 때만 지정                        |

- Google Cloud Console의 "승인된 리디렉션 URI"에 `http://localhost:3000/auth/google/callback`(운영은 실제 도메인)을 등록한다.
- 키·비밀값은 채팅·코드·문서에 적지 않는다. 변수가 없으면 로그인은 "not available"로 표시된다.

### 개발 전용 임시 사용자

웹에 `GOOGLE_CLIENT_ID`가 없는 **개발 환경에서만** 요청 헤더 `x-dev-user-id: <회원 ID>`(웹은 `DEV_COMMENT_USER_ID`)로 현재 회원을 지정할 수 있다. 운영(`NODE_ENV=production`)에서는 항상 무시한다. Google 설정을 넣으면 웹 쪽 임시 사용자는 꺼진다.

## 정렬·필터 규칙

| 대상                   | 규칙                                                             |
| ---------------------- | ---------------------------------------------------------------- |
| 행사 (status 미지정)   | **종료된 행사는 제외.** 진행 중 먼저, 그다음 시작일이 가까운 순  |
| 행사 (`status: ENDED`) | 최근에 시작한 순                                                 |
| 여행지                 | 이미지가 있는 항목 먼저, 그다음 최근 수정순 (`sourceModifiedAt`) |
| 공통                   | 비공개(`isPublic=false`) 콘텐츠는 목록·상세 모두에서 숨김        |

- 행사 상태는 DB에 저장하지 않고 **KST 오늘 날짜**로 계산한다. 종료일 당일까지는 진행 중이고, 종료일이 없으면 시작일 하루만 진행한다.
- 날짜 필드(`startDate`, `endDate`)는 `YYYY-MM-DD` 문자열이다.
- 검색어의 `%`, `_`는 일반 문자로 취급한다.
- **지역 필터(`regions`, 2026-12-17 추가):** `regionKo`가 목록 중 하나와 같은 항목만 보여 준다(여행지·행사 공통). 원본에 같은 지역이 다른 이름으로 들어온 경우를 묶는다(예: `경상남도`는 `경남`도, `전남광주통합특별시`는 `광주광역시`·`전라남도`도 포함). 최대 20개.
- **기간 필터(`from`, `to`, 행사만):** 기간과 하루라도 겹치는 행사(`시작일 ≤ to`, `종료일(없으면 시작일) ≥ from`). 둘 중 하나만 줘도 된다. 형식이 틀리거나 `from > to`면 `BAD_REQUEST`. 여행지에서는 무시한다. `status`와 함께 쓰면 둘 다 만족해야 하므로, 지난 기간을 보려면 `status: ENDED`도 지정한다(미지정이면 종료 행사는 제외).
- **지역별 개수 `contentRegionCounts(category, q, status, from, to)`(2026-12-17 추가):** `{ region, count }` 목록(국문 시·도 이름, 같은 지역의 다른 이름은 정식 이름으로 합침, 지역이 없는 항목은 제외). 지역 조건만 빼고 나머지 조건은 `contents`와 같아서, 웹 필터의 지역 옆 개수에 쓴다.
- 지역·기간 필터는 기존 인자를 바꾸지 않고 선택 인자만 더한 변경이다(팀 합의 전 추가, 확인 필요).
- 목록 페이지네이션은 offset 방식이다. 수집(Cron)이 돌면서 데이터가 바뀌는 중에는 항목이 겹치거나 빠질 수 있다.

## 결정이 필요한 것 (임시로 정한 부분)

- **종료 행사를 목록에 보여줄지.** 원본에서 확인되지 않아 기본은 제외로 두고 `status: ENDED`로만 볼 수 있게 했다.
- **검색 대상.** 제목과 시·도만 검색한다. 설명 본문, 주소 검색은 넣지 않았다.
- **지역·테마 필터.** 상세 원본 확인 전이라 만들지 않았다.
- **댓글 글자 수 상한(500자), 작성 빈도 제한.** 확정 전이다. 도배 방지(rate limit)는 아직 없다.

## 테스트

```bash
pnpm --filter api test
```

- 행사 상태 계산(KST 경계, 종료일 없음)과 검색어·페이지 보정은 단위 테스트로 검증한다.
- `apps/api/env/.env.test`는 gitignore 대상이다. `.env.example`을 복사하고 `NODE_ENV=test`, DB 이름을 `nori_test`로 바꿔서 만든다.
- DB를 쓰는 통합 테스트는 아직 없다.

## 내 댓글 (`myComments`, 2026-12-23 추가, 팀 합의 전)

로그인 회원 본인의 댓글을 마이페이지에 보여 주기 위한 조회다. 비로그인은 `UNAUTHENTICATED`. 비공개가 된 콘텐츠의 댓글은 빼고, `items`는 최신 5개, `totalCount`는 전체 개수다.

## 최근 댓글 (`recentComments`, 2026-12-24 추가, 팀 합의 전)

메인의 리뷰 목록에 쓴다. `recentComments(limit)`는 공개 콘텐츠의 최근 댓글 100건에서 골라 최신순으로 준다(기본 8개, 최대 12개, 비로그인 조회 가능). 20자보다 짧은 댓글은 빼고, 같은 내용이나 같은 콘텐츠는 하나만 남긴다. 작성자는 표시 이름과 프로필 사진만 준다. 고르는 규칙은 `comments/comment-rules.ts`의 `pickRecentComments`.

## 주변 갈 만한 곳 (`nearbyContents`, 2026-12-23 추가, 팀 합의 전)

`nearbyContents(id, limit)`는 기준 콘텐츠(축제·여행지)에서 **직선거리 10km 안의 공개 여행지**를 가까운 순으로 준다(`content`, `distanceKm`). 기본 4개, 최대 12개. 자기 자신은 뺀다. 좌표가 없거나 비공개·없는 ID면 빈 목록. 거리 계산은 `contents/geo.ts`.

## 분류 `FOOD` (2026-12-23, 팀 합의 전)

`ContentCategory`에 `FOOD`가 있다. `contents`·`contentRegionCounts`·`contentRemoved`는 여행지와 같은 규칙(이미지 우선, 최근 수정순, 상태·기간 필터 없음)이다. `nearbyContents`는 맛집 상세에서도 주변 **여행지**를 돌려준다.

## 방문 도장 (2026-12-23, 팀 합의 전)

- `collectStamp(contentId, latitude, longitude)`: 로그인 필요. 공개 콘텐츠이고 좌표가 있어야 하며, 현재 위치가 500m 안이어야 한다. 행사는 KST 기준 진행 중일 때만. 이미 받았으면 기존 도장을 돌려준다(회원·콘텐츠당 1개).
- `myStamps(contentId)`: 본인 도장(최신순). `contentId`는 선택.
- 좌표는 거리 확인에만 쓰고 저장·기록하지 않는다. 브라우저 위치는 조작할 수 있으므로 보상이 걸리는 기능에는 그대로 쓰지 않는다.
- 규칙은 `apps/api/src/stamps/stamp-rules.ts`(순수 함수, `test/unit`).
- **2026-12-23부터 위치 확인은 임시로 꺼져 있다**(`STAMP_LOCATION_CHECK = false`). `latitude`·`longitude`는 선택 인자이고, 꺼져 있으면 쓰지 않는다. 위의 500m·좌표 조건은 켰을 때의 규칙이다.
