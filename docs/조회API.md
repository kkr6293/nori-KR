# 조회 API

주소는 `POST http://localhost:4000/api/graphql`이다. 팀 합의 전 초안이다.

## 한눈에 보기

| 이름                  | 하는 일           | 로그인 |
| --------------------- | ----------------- | ------ |
| `contents`            | 목록·검색·필터    |        |
| `contentRegionCounts` | 지역별 개수       |        |
| `content`             | 상세              |        |
| `contentImages`       | 상세 사진 목록    |        |
| `contentRemoved`      | 사라진 콘텐츠인지 |        |
| `nearbyContents`      | 주변 여행지       |        |
| `comments`            | 상세 댓글         |        |
| `recentComments`      | 메인 리뷰         |        |
| `createComment`       | 댓글 쓰기         | 필요   |
| `updateComment`       | 댓글 고치기       | 필요   |
| `deleteComment`       | 댓글 지우기       | 필요   |
| `myComments`          | 내 댓글           | 필요   |
| `collectStamp`        | 도장 받기         | 필요   |
| `myStamps`            | 내 도장           | 필요   |
| `me`                  | 내 정보           |        |
| `loginWithGoogle`     | 로그인            |        |
| `deleteAccount`       | 회원 탈퇴         | 필요   |

**오류 코드**(`extensions.code`)

| 코드              | 뜻          |
| ----------------- | ----------- |
| `UNAUTHENTICATED` | 로그인 필요 |
| `FORBIDDEN`       | 권한 없음   |
| `NOT_FOUND`       | 없는 대상   |
| `BAD_REQUEST`     | 잘못된 입력 |

## 목록 `contents`

```graphql
query {
  contents(
    category: EVENT # 필수. EVENT | PLACE | FOOD
    q: "festival" # 제목·시·도 검색
    status: ONGOING # 축제만. UPCOMING | ONGOING | ENDED
    regions: ["서울특별시"] # 국문 시·도, 최대 20개
    from: "2027-01-01" # 축제만
    to: "2027-01-31" # 축제만
    limit: 20 # 기본 20, 최대 50
    offset: 0
  ) {
    totalCount
    hasMore
    items {
      id
      titleKo
      titleEn
      startDate
      endDate
      status
    }
  }
}
```

**정렬**

| 대상        | 순서                            |
| ----------- | ------------------------------- |
| 축제        | 진행 중 → 시작일이 가까운 순    |
| 종료된 축제 | 최근에 시작한 순                |
| 여행지·맛집 | 사진 있는 것 먼저 → 최근 수정순 |

**규칙**

- 종료된 축제는 `status: ENDED`일 때만 나온다(임시 정책).
- 기간 필터는 하루라도 겹치면 포함한다. `from`이 `to`보다 늦으면 `BAD_REQUEST`다.
- 지역은 다른 이름도 함께 찾는다. 예: `경상남도`와 `경남`.
- 더 받으려면 `offset`을 받은 개수만큼 늘린다.
- 비공개 콘텐츠는 어디에도 나오지 않는다.

`contentRegionCounts`는 지역만 빼고 같은 조건으로 센 `{ region, count }` 목록이다.

## 상세

### `content(id)`

제목, 설명, 주소, 좌표, 기간, 상태, `homepage`, `useTimeKo`, `useFeeKo`, `restDateKo`를 준다. 없는 ID와 비공개는 `null`이다.

### `contentRemoved(id, category)`

비공개가 된 콘텐츠면 `true`다. "더 이상 제공되지 않음" 안내와 일반 404를 구분할 때 쓴다.

### `contentImages(id)`

- 대표 사진이 맨 앞이고 최대 10장이다. 사진마다 공공누리 유형(`kogl`)이 붙는다.
- ⚠️ **처음 열 때 TourAPI를 한 번 부른다.** 하루 한도를 같이 쓴다. 결과는 6시간 기억한다.
- 대표 사진의 유형을 모르면 한 번 더 부른다.
- 실패하면 대표 사진만 준다.

### `nearbyContents(id, limit)`

직선거리 10km 안의 **여행지**를 가까운 순으로 준다. 기본 4개, 최대 12개다. 좌표가 없으면 빈 목록이다.

## 댓글

```graphql
query {
  comments(contentId: 1, limit: 10, offset: 0) {
    totalCount
    hasMore
    items {
      id
      body
      createdAt
      canEdit
      canDelete
      edited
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
  }
}
mutation {
  updateComment(id: 1, body: "Go early!") {
    id
    edited
  }
}
mutation {
  deleteComment(id: 1)
}
```

| 동작 | 누가             | 규칙                         |
| ---- | ---------------- | ---------------------------- |
| 조회 | 누구나           | 최신순, 기본 10개, 최대 50개 |
| 작성 | 회원             | 1~500자                      |
| 수정 | 본인만           | 관리자도 남의 댓글은 못 고침 |
| 삭제 | 본인 또는 관리자 |                              |

- 내용이 그대로면 수정으로 치지 않는다.
- 이메일은 내보내지 않는다.
- 도배 방지는 아직 없다.
- **`myComments`:** 내 댓글 최신 5개와 전체 개수.
- **`recentComments(limit)`:** 최근 댓글 기본 8개, 최대 12개. 20자보다 짧은 것과 중복은 뺀다.

## 방문 도장

- **`collectStamp(contentId, latitude, longitude)`:** 회원과 장소마다 하나만 받는다. 축제는 진행 중일 때만 된다.
- **`myStamps(contentId)`:** 내 도장 최신순. `contentId`는 생략할 수 있다.
- ⚠️ **위치 확인은 꺼져 있다**(`STAMP_LOCATION_CHECK = false`). 켜면 500m 안에서만 받는다.
- 켜려면 API의 `stamps/stamp-rules.ts`와 웹의 `features/stamps/config.ts`를 함께 `true`로 바꾼다.
- 좌표는 저장하지 않는다. 위치는 조작할 수 있으므로 보상이 걸린 기능에는 쓰지 않는다.

## 로그인

Google 로그인이고 토큰 방식이다. 결정 기록은 [기획서.md](기획서.md) 11장에 있다.

| 이름                                 | 하는 일                        |
| ------------------------------------ | ------------------------------ |
| `loginWithGoogle(code, redirectUri)` | Google에 확인하고 토큰을 준다  |
| `me`                                 | 내 정보. 비로그인은 `null`     |
| `deleteAccount`                      | 회원 정보, 댓글, 도장을 지운다 |

- 요청에 `Authorization: Bearer <토큰>`을 붙인다. 30일 유효하다.
- 하루 지난 토큰으로 `me`를 부르면 새 토큰(`renewedToken`)을 준다.
- 요청마다 회원을 다시 확인해서 탈퇴와 관리자 지정이 바로 반영된다.
- ⚠️ 로그아웃해도 이미 나간 토큰은 만료 전까지 쓸 수 있다. 막으려면 추가 장치가 필요하다(미정).

### 설정

| 파일                            | 변수                                       |
| ------------------------------- | ------------------------------------------ |
| `apps/api/env/.env.development` | `AUTH_TOKEN_SECRET` (32자 이상)            |
| `apps/api/env/.env.development` | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` |
| `apps/web/.env.local`           | `GOOGLE_CLIENT_ID`                         |
| `apps/web/.env.local`           | `APP_ORIGIN` (프록시 뒤에서만)             |

- Google Cloud Console에 리디렉션 주소 `http://localhost:3000/auth/google/callback`을 등록한다.
- 비밀값은 채팅·코드·문서에 적지 않는다.
- 개발용 `x-dev-user-id` 헤더는 운영에서 항상 무시된다.

## 팀이 정할 것

- 종료된 축제를 목록에 보여 줄지
- 설명과 주소까지 검색할지
- 댓글 500자 제한과 작성 빈도 제한

## 테스트

```bash
pnpm --filter api test
```

`apps/api/env/.env.test`가 있어야 한다. `.env.example`을 복사해 `NODE_ENV=test`, 데이터베이스 이름 `nori_test`로 바꾼다. 데이터베이스를 쓰는 테스트는 아직 없다.

---

자세한 규칙과 이전 결정: [기록/조회API-원문.md](기록/조회API-원문.md)
