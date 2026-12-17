import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import type { ContentCategory } from '@/gql/graphql';
import { CommentSection } from '@/features/comments/CommentSection';
import { fetchContent } from './api';
import { STATUS_LABEL, formatDateRange, pickText } from './format';
import { badge } from '@/components/ui.css';
import { LocationMap } from './LocationMap';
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
  const listHref = category === 'EVENT' ? '/events' : '/places';

  return (
    <>
      <Link href={listHref} className={styles.back}>
        ← Back to {category === 'EVENT' ? 'events' : 'places'}
      </Link>

      <div className={styles.layout}>
        <div className={styles.media}>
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
        </div>

        <div className={styles.side}>
          <div className={styles.head}>
            {content.status && (
              <span className={badge[content.status]}>
                {STATUS_LABEL[content.status]}
              </span>
            )}
            <h1 className={styles.title}>{title}</h1>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>

          <dl className={styles.info}>
            {dates && (
              <>
                <dt className={styles.label}>Dates</dt>
                <dd className={styles.value}>{dates}</dd>
              </>
            )}
            {region && (
              <>
                <dt className={styles.label}>Region</dt>
                <dd className={styles.value}>{region}</dd>
              </>
            )}
            {address && (
              <>
                <dt className={styles.label}>Address</dt>
                <dd className={styles.value}>{address}</dd>
              </>
            )}
          </dl>

          {overview && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>About</h2>
              <p className={styles.text}>{overview}</p>
            </section>
          )}

          {content.latitude !== null && content.longitude !== null && (
            <LocationMap
              latitude={content.latitude}
              longitude={content.longitude}
              title={title}
            />
          )}
        </div>
      </div>

      <div className={styles.comments}>
        <Suspense
          fallback={<p className={styles.missing}>Loading comments…</p>}
        >
          <CommentSection contentId={content.id} />
        </Suspense>
      </div>
    </>
  );
}
