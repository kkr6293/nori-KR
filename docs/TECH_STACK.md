# 놀이(Nori) — 기술 스택

> 출처: 사용자가 제공한 기술 스택 표(이미지). 노션 기획서 D 문서의 "프레임워크·버전 확인 전" 항목을 이 표로 대체한다.

| 분류        | 기술                   | 비고                                                |
| ----------- | ---------------------- | --------------------------------------------------- |
| 모노레포    | pnpm 워크스페이스      | `apps/*`, `packages/*`                              |
| 모노레포    | Turborepo              | 루트에서 `pnpm dev`, `pnpm build`로 한 번에 실행    |
| 언어        | TypeScript 7           | api, web 모두 단독 사용                             |
| 백엔드      | NestJS                 | 포트 4000. Nest CLI 대신 `tsc` + `node`로 빌드·실행 |
| 프론트엔드  | Next.js                | App Router, `src/`, 포트 3000, Tailwind 없음        |
| DB          | PostgreSQL 17          | Docker Compose, 호스트 포트 5433                    |
| ORM         | Prisma 8               | 릴리스 후보(RC), `contract.prisma` 사용             |
| API         | GraphQL                | NestJS GraphQL 모듈                                 |
| API         | GraphQL Code Generator | 프론트에서 타입 자동 생성                           |
| 린터/포매터 | oxlint + Prettier      | ESLint는 쓰지 않음                                  |
| 컨테이너    | Docker, Docker Compose | 앱별 Dockerfile, 전체 실행                          |
| 배포        | AWS ECR, ECS           | 컨테이너 이중화 배포                                |
| 배포        | Pulumi                 | 인프라를 코드로 관리                                |

## 요약

- 구조: `apps/api`(NestJS, :4000), `apps/web`(Next.js, :3000), `packages/*`(공용)
- 로컬 DB: PostgreSQL 17, 호스트 포트 **5433** (기본 5432 아님)
- 금지: ESLint, Tailwind, Nest CLI

## 주의

- 기획서(PLAN.md)에서는 AWS 구성(ECS 이중화 vs 단일/EC2)과 비용이 아직 미확정이다. 이 표는 ECS 이중화를 전제로 하므로 비용 검토 결과에 따라 바뀔 수 있다.
- Prisma 8은 RC이므로 버전 고정과 업그레이드 시 호환성을 확인한다.
- 위 기술의 실제 설치·설정은 아직 이루어지지 않았다.
