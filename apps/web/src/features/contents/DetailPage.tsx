import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import type { ContentCategory } from '@/gql/graphql';
import { CommentSection } from '@/features/comments/CommentSection';
import { fetchContent } from './api';
import { STATUS_LABEL, formatDateRange, pickText } from './format';
import * as styles from './DetailPage.css';

type Props = {
  category: ContentCategory;
  params: Promise<{ id: string }>;
};

export function DetailPage(props: Props) {
  return (
    <main className={styles.page}>
      <Suspense fallback={<p className={styles.missing}>Loading…</p>}>
        <DetailContent {...props} />
      </Suspense>
    </main>
  );
}

async function DetailContent({ category, params }: Props) {
  const { id: rawId } = await params;
  if (!/^\d{1,9}$/.test(rawId)) notFound();

  let content;
  try {
    content = await fetchContent(Number(rawId));
  } catch {
    return (
      <p className={styles.missing} role="alert">
        Could not load this page. Please try again in a moment.
      </p>
    );
  }
  // 없는 ID, 비공개 콘텐츠, 다른 카테고리의 ID는 모두 404로 처리한다.
  if (!content || content.category !== category) notFound();

  const title = pickText(content.titleEn, content.titleKo) ?? '';
  const subtitle = content.titleEn ? content.titleKo : null;
  const overview = pickText(content.overviewEn, content.overviewKo);
  const address = pickText(content.addressEn, content.addressKo);
  const region = pickText(content.regionEn, content.regionKo);
  const dates = formatDateRange(content.startDate, content.endDate);
  const hasCoords = content.latitude !== null && content.longitude !== null;
  const listHref = category === 'EVENT' ? '/' : '/places';

  return (
    <>
      <Link href={listHref} className={styles.back}>
        ← Back to {category === 'EVENT' ? 'events' : 'places'}
      </Link>

      <div className={styles.hero}>
        {content.imageUrl ? (
          // oxlint-disable-next-line nextjs/no-img-element
          <img
            src={content.imageUrl}
            alt={title}
            className={styles.heroImage}
          />
        ) : (
          <div className={styles.heroEmpty}>No image</div>
        )}
      </div>

      <div className={styles.head}>
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>

      <dl className={styles.info}>
        {content.status && (
          <>
            <dt className={styles.label}>Status</dt>
            <dd>{STATUS_LABEL[content.status]}</dd>
          </>
        )}
        {dates && (
          <>
            <dt className={styles.label}>Dates</dt>
            <dd>{dates}</dd>
          </>
        )}
        {region && (
          <>
            <dt className={styles.label}>Region</dt>
            <dd>{region}</dd>
          </>
        )}
        {address && (
          <>
            <dt className={styles.label}>Address</dt>
            <dd>{address}</dd>
          </>
        )}
        {hasCoords && (
          <>
            <dt className={styles.label}>Map</dt>
            <dd>
              {/* 지도 공급자가 확정되기 전까지는 외부 지도로 연결한다. */}
              <a
                className={styles.link}
                href={`https://www.google.com/maps?q=${content.latitude},${content.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on Google Maps
              </a>
            </dd>
          </>
        )}
      </dl>

      {overview && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>About</h2>
          <p className={styles.text}>{overview}</p>
        </section>
      )}

      <Suspense fallback={<p className={styles.missing}>Loading comments…</p>}>
        <CommentSection contentId={content.id} />
      </Suspense>
    </>
  );
}
