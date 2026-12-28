import Link from 'next/link';
import type { ContentCategory, EventStatus } from '@/gql/graphql';
import { fetchMe } from '@/features/auth/api';
import { contentPath } from '@/lib/content-path';
import { getT } from '@/lib/i18n/server';
import { fetchMyStamps } from './api';
import { StampButton } from './StampButton';
import { formatStampDate } from './format';
import * as styles from './Stamp.css';

type Props = {
  contentId: number;
  category: ContentCategory;
  // 행사만 값이 있다.
  status: EventStatus | null;
};

// 상세의 도장 칸: 비로그인 → 로그인 안내, 받은 곳 → 받은 날, 행사 기간 밖 → 안내, 그 밖 → 버튼.
export async function StampSlot({ contentId, category, status }: Props) {
  const t = await getT();
  const me = await fetchMe();
  if (!me) {
    const returnTo = encodeURIComponent(contentPath(category, contentId));
    return (
      <div className={styles.slot}>
        <Link href={`/login?returnTo=${returnTo}`} className={styles.button}>
          {t('로그인하고 방문 도장 받기')}
        </Link>
      </div>
    );
  }

  const stamps = await fetchMyStamps(contentId).catch(() => null);
  if (!stamps) return null;
  const stamp = stamps[0];

  return (
    <div className={styles.slot}>
      {stamp ? (
        <p className={styles.collected}>
          ✓{' '}
          {t('{date}에 도장을 받았어요', {
            date: formatStampDate(stamp.createdAt),
          })}{' '}
          · <Link href="/mypage?tab=stamps">{t('내 도장 보기')}</Link>
        </p>
      ) : status && status !== 'ONGOING' ? (
        <p className={styles.hint}>
          {t('방문 도장은 행사 기간에만 받을 수 있어요.')}
        </p>
      ) : (
        <StampButton contentId={contentId} />
      )}
    </div>
  );
}
