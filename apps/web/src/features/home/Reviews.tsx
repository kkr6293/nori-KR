import Link from 'next/link';
import { Suspense } from 'react';
import { fetchRecentComments } from '@/features/comments/api';
import { CommentAvatar } from '@/features/comments/CommentAvatar';
import { pickText } from '@/features/contents/format';
import type { ContentCategory } from '@/gql/graphql';
import { contentPath } from '@/lib/content-path';
import { getT } from '@/lib/i18n/server';
import { ReviewCarousel } from './ReviewCarousel';
import * as styles from './Reviews.css';

// 메인의 리뷰 목록: 여러 축제·여행지에 달린 최근 댓글. 누르면 그 상세로 간다.
export function Reviews() {
  return (
    <Suspense fallback={<div className={styles.placeholder} aria-hidden />}>
      <ReviewList />
    </Suspense>
  );
}

// 불러오지 못했거나 댓글이 없으면 섹션을 통째로 숨긴다.
async function ReviewList() {
  const t = await getT();
  const reviews = await fetchRecentComments().catch(() => []);
  if (reviews.length === 0) return null;
  return (
    <section className={styles.section} aria-labelledby="reviews">
      <h2 id="reviews" className={styles.title}>
        {t('여행자들이 남긴 생생 리뷰')}
      </h2>
      <p className={styles.sub}>
        {t('축제와 여행지에 달린 최근 댓글을 모았어요.')}
      </p>
      <ReviewCarousel>
        {reviews.map((review) => (
          <Link
            key={review.id}
            href={contentPath(
              review.contentCategory as ContentCategory,
              review.contentId,
            )}
            className={styles.card}
          >
            <span className={styles.avatar}>
              <CommentAvatar
                name={review.author.displayName}
                pictureUrl={review.author.pictureUrl ?? null}
              />
            </span>
            <span className={styles.body}>{review.body}</span>
            <span className={styles.content}>
              {pickText(
                review.contentTitleEn ?? null,
                review.contentTitleKo,
                t.lang,
              )}
            </span>
            <span className={styles.author}>{review.author.displayName}</span>
          </Link>
        ))}
      </ReviewCarousel>
    </section>
  );
}
