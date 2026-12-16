# 놀이(Nori) — 데이터 모델

스키마 원본: [apps/api/src/prisma/contract.prisma](../apps/api/src/prisma/contract.prisma) (Prisma 8 계약 파일).
`contract.json`, `contract.d.ts`는 자동 생성 파일이므로 직접 수정하지 않는다.

기획서 CT-01(데이터 모델), CT-03(인증·회원), CT-04(댓글)의 **초안**이다. 팀 합의 전이므로 바꿀 수 있다.

## 테이블

### Content (여행지·행사)

한 테이블에 두고 `category`로 구분한다. 여행지와 행사는 서로 연결하지 않는다(DISC-01).

| 필드                   | 타입               | 설명                                               |
| ---------------------- | ------------------ | -------------------------------------------------- |
| id                     | Int PK             | 내부 ID                                            |
| sourceId               | String             | TourAPI 원본 식별자                                |
| sourceType             | Int                | TourAPI 유형 코드 (여행지 12/14, 행사 15)          |
| category               | `place` \| `event` | 콘텐츠 유형                                        |
| titleKo, titleEn       | String, String?    | 제목 (국문 / 영문)                                 |
| overviewKo, overviewEn | String?            | 설명                                               |
| addressKo, addressEn   | String?            | 주소                                               |
| regionKo, regionEn     | String?            | 시·도                                              |
| imageUrl               | String?            | 대표 이미지                                        |
| latitude, longitude    | Float?             | 지도 좌표                                          |
| startDate, endDate     | Date?              | 행사 기간. 달력 날짜(KST 기준 해석). 여행지는 비움 |
| isPublic               | Boolean            | TourAPI에서 사라지면 false (비공개)                |
| sourceModifiedAt       | DateTime?          | TourAPI 원본 수정 시각 (여행지 정렬 기준)          |
| createdAt, updatedAt   | DateTime           | 생성·수정 시각                                     |

- 유니크: `(category, sourceId)`
- 인덱스: `(category, isPublic)`
- **행사 상태(예정/진행 중/종료)는 저장하지 않는다.** 조회할 때 KST 오늘 날짜와 비교해 계산한다.
  - 종료일 다음 날 0시부터 종료, 종료일이 없으면 시작일 하루만 진행.

### User (회원)

Google 로그인 정보만 저장한다(AUTH-02).

| 필드        | 타입              | 설명                      |
| ----------- | ----------------- | ------------------------- |
| id          | Int PK            |                           |
| googleId    | String UNIQUE     | Google 계정 ID            |
| email       | String            |                           |
| displayName | String            | 댓글에 공개되는 표시 이름 |
| pictureUrl  | String?           | 프로필 사진 URL           |
| role        | `user` \| `admin` | 관리자는 DB에서 직접 지정 |
| createdAt   | DateTime          |                           |

### Comment (상세 댓글)

| 필드                 | 타입             | 설명                                  |
| -------------------- | ---------------- | ------------------------------------- |
| id                   | Int PK           |                                       |
| contentId            | Int FK → Content | 삭제 시 CASCADE                       |
| userId               | Int FK → User    | 회원 탈퇴 시 CASCADE (본인 댓글 삭제) |
| body                 | String           | 짧은 글. 후기·질문·평점 구분 없음     |
| createdAt, updatedAt | DateTime         |                                       |

- 인덱스: `(contentId, createdAt)`, `(userId)`

## 아직 넣지 않은 것 (미확정)

- **세션 저장 방식.** 로그인 유지는 토큰 방식으로 결정됐다(2026-12-16, PLAN.md 11장). 리프레시 토큰을 DB에 저장할지 등 세부는 미정이라 테이블을 만들지 않았다(CT-03).
- **댓글 좋아요·조회수.** 1차 포함 여부가 재논의 중이라 필드를 만들지 않았다(COMMENT-02).
- **댓글 글자 수 제한, 수정·삭제 정책.** 원본 명세 대조 후 결정한다.
- **번역 상태 필드.** 번역 공급자와 수집 방식이 정해지면 추가한다(CT-05).
- **전문 검색 인덱스.** 검색 대상과 방식이 정해지면 추가한다(DISC-05).

## 명령어

모두 `apps/api`에서 실행한다. DB는 `docker compose up -d postgres`로 먼저 띄운다.

| 작업                        | 명령                                                               |
| --------------------------- | ------------------------------------------------------------------ |
| 계약 파일 수정 후 타입 생성 | `pnpm prisma:emit`                                                 |
| 로컬 DB에 반영              | `pnpm exec dotenv -e ./env/.env.development -- prisma db update`   |
| 반영 계획만 확인            | 위 명령에 `--dry-run` 추가                                         |
| 샘플 데이터 넣기            | `pnpm db:seed` (기존 Content·User·Comment를 모두 지우고 다시 넣음) |

- `db update`는 마이그레이션 파일을 남기지 않으므로 **로컬·개발용 DB에만** 쓴다. 운영 DB는 `migration plan` → `db migrate` 경로를 따른다.
- 데이터가 사라지는 변경은 `--delete <Model.field>`로 명시해야 적용된다.
- 시드의 행사 날짜는 실행일 기준 상대 날짜라서, 실행할 때마다 진행 중·예정·종료 상태가 섞여 나온다.
- 시드는 `NODE_ENV=production`에서 실행을 거부한다.

## TourAPI 수집

한국관광공사 국문 관광정보 서비스(`KorService2`)에서 가져온다. 코드는 `apps/api/src/tourapi`, 실행은 `pnpm --filter api sync:tourapi`. 인증키(`TOURAPI_KEY`)는 공공데이터포털의 Decoding 키를 `apps/api/env/.env.development`에 넣는다.

| 대상                | 호출              | 비고                                                              |
| ------------------- | ----------------- | ----------------------------------------------------------------- |
| 여행지(유형 12, 14) | `areaBasedList2`  | 전체 약 15,500건                                                  |
| 행사(유형 15)       | `searchFestival2` | 실행일 1년 전 이후 시작한 행사. 시작일을 알 수 없는 행사는 건너뜀 |
| 시·도 이름          | `ldongCode2`      | 법정동 시·도 코드를 이름으로                                      |
| 설명(`overviewKo`)  | `detailCommon2`   | 항목당 1회 호출                                                   |

- **같은 데이터로 여러 번 실행해도 안전하다.** 새 항목은 추가, 원본 수정 시각이 바뀐 항목은 갱신, 그대로면 건드리지 않는다.
- **목록에서 사라진 항목은 비공개(`isPublic=false`)로 바꾼다.** 행사는 조회 범위 밖의 오래된 행사를 비공개로 바꾸지 않는다. 데이터는 지우지 않아 댓글이 보존된다.
- **호출 한도: 하루 1,000회, 목록 수집에 약 19회.** 설명은 호출 수가 많아 `DETAIL_BUDGET`(기본 600) 만큼만 가져오고, 행사 → 이미지 있는 여행지 → 나머지 순서로 채운다. 남은 항목은 다음 실행에서 이어서 가져온다(`detailSyncedAt`이 비어 있는 항목). 원본이 바뀌면 설명도 다시 가져온다.
- 순간 호출 제한(HTTP 429)을 피하려고 요청 사이에 0.3초 간격을 두고, 실패하면 점점 길게 기다리며 재시도한다. 한도에 가까워지면(남은 20회 이하) 중단한다.
- **영문은 영문 서비스(`EngService2`)에서 제목·주소·시·도만 채운다.** 같은 키로 호출된다. 영문 서비스는 콘텐츠 ID와 유형 코드(관광지 76, 문화시설 78, 행사 85)가 국문과 달라서, **같은 좌표(소수 넷째 자리)에 있고 국문 이름이 맞는 항목만** 연결한다. 제목이 "영문 (한글)" 또는 "한글 (영문)" 형태라서 국문 이름을 뽑을 수 있다. 확실하지 않으면 잘못된 영문을 붙이느니 비워 둔다.
  - 연결 결과(2026-12-14 기준): 여행지 12,010 / 15,476건, 행사 364 / 883건. 영문 서비스에 없는 항목은 국문으로 대체 표시된다.
  - 영문 설명(`overviewEn`)은 아직 없다. 영문 콘텐츠 ID를 저장할 컬럼이 없어서 상세 호출을 연결할 수 없다. 컬럼 추가는 공통 계약(DB 스키마) 변경이라 팀 합의 후 진행한다.
  - 국문 수집 없이 영문만 다시 채우려면 `DETAIL_BUDGET=0 pnpm --filter api sync:tourapi`, 영문을 건너뛰려면 `SKIP_ENGLISH=1`.
- 정기 실행(Cron/스케줄러)은 배포 방식이 정해지기 전이라 연결하지 않았다. 지금은 수동 실행이다.
