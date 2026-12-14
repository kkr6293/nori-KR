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
- **댓글 조회·작성.** 5단계(Google 로그인 + 댓글)에서 만든다.

## 테스트

```bash
pnpm --filter api test
```

- 행사 상태 계산(KST 경계, 종료일 없음)과 검색어·페이지 보정은 단위 테스트로 검증한다.
- `apps/api/env/.env.test`는 gitignore 대상이다. `.env.example`을 복사하고 `NODE_ENV=test`, DB 이름을 `nori_test`로 바꿔서 만든다.
- DB를 쓰는 통합 테스트는 아직 없다.
