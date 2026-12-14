# 놀이(Nori) — 조회 API (GraphQL)

엔드포인트: `POST http://localhost:4000/api/graphql`

구현: [apps/api/src/contents](../apps/api/src/contents). 기획서 CT-02(조회 API), DISC-02~05, DETAIL-01에 해당하는 **초안**이다.

## 쿼리

### contents — 여행지·행사 목록

```graphql
query {
  contents(
    category: EVENT # 필수. EVENT | PLACE
    q: "festival" # 선택. 제목·시·도(국문/영문) 부분 검색, 대소문자 무시
    status: ONGOING # 선택. 행사만. UPCOMING | ONGOING | ENDED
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
    latitude
    longitude
    imageUrl
    status
  }
}
```

없는 ID, 비공개 콘텐츠는 `null`이다.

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
  deleteComment(id: 1)
}
```

| 규칙      | 내용                                                                    |
| --------- | ----------------------------------------------------------------------- |
| 조회      | 비로그인 가능. 최신순, 기본 10개(최대 50). 비공개·없는 콘텐츠는 빈 목록 |
| 작성      | 회원만. 앞뒤 공백 제거 후 1~500자. 비공개·없는 콘텐츠는 `NOT_FOUND`     |
| 삭제      | **작성자 본인 또는 관리자.** 그 외는 `FORBIDDEN`                        |
| 수정      | 없음. 원본 명세에서 정책을 확인하지 못해 만들지 않았다                  |
| 공개 정보 | 작성자의 표시 이름과 사진 URL만. 이메일은 노출하지 않는다               |

오류는 `extensions.code`로 구분한다: `UNAUTHENTICATED`(로그인 필요), `FORBIDDEN`, `NOT_FOUND`, `BAD_REQUEST`(내용 검증 실패).

### 현재 사용자 (임시 구현)

Google 로그인이 아직 없어서, **개발 환경에서만** 요청 헤더 `x-dev-user-id: <회원 ID>`로 현재 회원을 지정한다. `NODE_ENV=production`에서는 이 헤더를 무시하고 항상 비로그인으로 취급한다. 로그인을 만들면 `apps/api/src/auth/auth.service.ts`의 `resolveViewer`만 세션 기반으로 바꾸면 된다.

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
- 목록 페이지네이션은 offset 방식이다. 수집(Cron)이 돌면서 데이터가 바뀌는 중에는 항목이 겹치거나 빠질 수 있다.

## 결정이 필요한 것 (임시로 정한 부분)

- **종료 행사를 목록에 보여줄지.** 원본에서 확인되지 않아 기본은 제외로 두고 `status: ENDED`로만 볼 수 있게 했다.
- **검색 대상.** 제목과 시·도만 검색한다. 설명 본문, 주소 검색은 넣지 않았다.
- **지역·테마 필터.** 상세 원본 확인 전이라 만들지 않았다.
- **댓글 글자 수 상한(500자), 수정 기능 유무, 작성 빈도 제한.** 확정 전이다. 도배 방지(rate limit)는 아직 없다.

## 테스트

```bash
pnpm --filter api test
```

- 행사 상태 계산(KST 경계, 종료일 없음)과 검색어·페이지 보정은 단위 테스트로 검증한다.
- `apps/api/env/.env.test`는 gitignore 대상이다. `.env.example`을 복사하고 `NODE_ENV=test`, DB 이름을 `nori_test`로 바꿔서 만든다.
- DB를 쓰는 통합 테스트는 아직 없다.
