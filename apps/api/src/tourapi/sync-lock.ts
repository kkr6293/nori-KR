import { db } from '#prisma/db.js';

// 수집이 동시에 두 번 돌지 않도록 PostgreSQL 어드바이저리 락을 잡는다(ADR 0002: 한 번만 실행).
// 트랜잭션 락이라 작업이 끝나거나 프로세스가 죽으면 자동으로 풀린다.
// 락은 트랜잭션을 열어 둔 동안만 유지되므로, 작업 전체를 이 트랜잭션 안에서 기다린다.
const LOCK_KEY = 4_820_190_001;

export type LockResult<T> = { locked: true; value: T } | { locked: false };

export async function withSyncLock<T>(
  job: () => Promise<T>,
): Promise<LockResult<T>> {
  return db.transaction(async (tx) => {
    const rows = await tx.query(
      tx.raw.sql`SELECT pg_try_advisory_xact_lock(${LOCK_KEY}) AS locked`
        .returnsRow({ locked: 'pg/bool@1' })
        .build(),
    );
    if (!rows[0]?.locked) return { locked: false } as const;
    return { locked: true, value: await job() } as const;
  });
}
