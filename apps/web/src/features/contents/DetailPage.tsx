import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import type { ContentCategory } from '@/gql/graphql';
import { CommentSection } from '@/features/comments/CommentSection';
import { buttonPrimary } from '@/components/ui.css';
import { fetchContent, fetchContentImages, fetchContentRemoved } from './api';
import { STATUS_LABEL, formatDateRange, pickText } from './format';
import { badge } from '@/components/ui.css';
import { BackButton } from './BackButton';
import { ImageGallery } from './ImageGallery';
import { ShareActions } from './ShareActions';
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

// 링크에 보여 줄 짧은 이름: "www." 뗀 도메인
function websiteLabel(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

// TourAPI에서 사라져 비공개가 된 콘텐츠. 댓글도 보여 주지 않는다.
function RemovedNotice({ category }: { category: ContentCategory }) {
  const isEvent = category === 'EVENT';
  return (
    <div className={styles.removed}>
      <h1 className={styles.removedTitle}>
        This {isEvent ? 'event' : 'place'} is no longer available
      </h1>
      <p className={styles.removedText}>
        The source no longer provides this {isEvent ? 'event' : 'place'}, so we
        cannot show it anymore.
      </p>
      <Link href={isEvent ? '/events' : '/places'} className={buttonPrimary}>
        {isEvent ? 'Browse events' : 'Browse places'}
      </Link>
    </div>
  );
}

async function DetailContent({ category, params }: Props) {
  const { id: rawId } = await params;
  if (!/^\d{1,9}$/.test(rawId)) notFound();

  // 조회에 실패하면 예외를 그대로 던져 오류 화면(app/error.tsx, 다시 시도 버튼)이 뜨게 한다.
  const [content, extraImages] = await Promise.all([
    fetchContent(Number(rawId)),
    fetchContentImages(Number(rawId)),
  ]);
  // 없는 ID, 비공개 콘텐츠, 다른 카테고리의 ID는 모두 404로 처리한다.
  if (!content && (await fetchContentRemoved(Number(rawId), category))) {
    return <RemovedNotice category={category} />;
  }
  if (!content || content.category !== category) notFound();

  const title = pickText(content.titleEn, content.titleKo) ?? '';
  const subtitle = content.titleEn ? content.titleKo : null;
  const overview = pickText(content.overviewEn, content.overviewKo);
  const address = pickText(content.addressEn, content.addressKo);
  const region = pickText(content.regionEn, content.regionKo);
  const dates = formatDateRange(content.startDate, content.endDate);
  const hasSourceText = Boolean(
    content.useTimeKo || content.useFeeKo || content.restDateKo,
  );
  const mainImages =
    extraImages.length > 0
      ? extraImages
      : content.imageUrl
        ? [{ url: content.imageUrl, kogl: null }]
        : [];

  return (
    <>
      <div className={styles.layout}>
        <div className={styles.media}>
          <BackButton
            listPath={category === 'EVENT' ? '/events' : '/places'}
            label={
              category === 'EVENT' ? 'Back to festivals' : 'Back to travel'
            }
          />
          <ImageGallery images={mainImages} title={title} />
        </div>

        <div className={styles.side}>
          <div className={styles.head}>
            {/* 상태 뱃지(왼쪽)와 공유·하트 버튼(오른쪽 끝) */}
            <div className={styles.topRow}>
              {content.status && (
                <span className={badge[content.status]}>
                  {STATUS_LABEL[content.status]}
                </span>
              )}
              <ShareActions
                contentId={content.id}
                path={`/${category === 'EVENT' ? 'events' : 'places'}/${content.id}`}
              />
            </div>
            <h1 className={styles.title}>{title}</h1>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>

          <dl
            className={`${styles.info} ${hasSourceText ? '' : styles.infoNoNote}`}
          >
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
            {content.useTimeKo && (
              <>
                <dt className={styles.label}>Hours</dt>
                <dd className={styles.valueText}>{content.useTimeKo}</dd>
              </>
            )}
            {content.useFeeKo && (
              <>
                <dt className={styles.label}>Admission</dt>
                <dd className={styles.valueText}>{content.useFeeKo}</dd>
              </>
            )}
            {content.restDateKo && (
              <>
                <dt className={styles.label}>Closed</dt>
                <dd className={styles.valueText}>{content.restDateKo}</dd>
              </>
            )}
            {content.homepage && (
              <>
                <dt className={styles.label}>Website</dt>
                <dd className={styles.value}>
                  <a
                    href={content.homepage}
                    className={styles.websiteLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {websiteLabel(content.homepage)}
                  </a>
                </dd>
              </>
            )}
          </dl>
          {hasSourceText && (
            <p className={styles.note}>
              Hours, admission and closing days are shown as provided by the
              source, in Korean.
            </p>
          )}

          {overview && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>About</h2>
              <p className={styles.text}>{overview}</p>
              {/* 영문 설명은 모두 자동(AI) 번역이라 안내하고, 국문 원문을 펼쳐 볼 수 있게 한다. */}
              {content.overviewEn && content.overviewKo && (
                <>
                  <p className={styles.translationNote}>
                    Translated automatically from Korean and may contain errors.
                  </p>
                  <details className={styles.original}>
                    <summary className={styles.originalSummary}>
                      View original (Korean)
                    </summary>
                    <p className={`${styles.text} ${styles.originalText}`}>
                      {content.overviewKo}
                    </p>
                  </details>
                </>
              )}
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
