import { CATEGORY_NOUN, contentPath, LIST_PATH } from '@/lib/content-path';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import type { ContentCategory } from '@/gql/graphql';
import { CommentSection } from '@/features/comments/CommentSection';
import { buttonPrimary } from '@/components/ui.css';
import { getT } from '@/lib/i18n/server';
import { fetchContent, fetchContentImages, fetchContentRemoved } from './api';
import {
  STATUS_LABEL,
  formatDateRange,
  pickRegionShort,
  pickText,
} from './format';
import { badge } from '@/components/ui.css';
import { BackButton } from './BackButton';
import { ImageGallery } from './ImageGallery';
import { ShareActions } from './ShareActions';
import { LocationMap } from './LocationMap';
import { isKoreanCoordinate } from './map-url';
import { NearbyPlaces } from './NearbyPlaces';
import { WeatherForecast } from './WeatherForecast';
import { StampSlot } from '@/features/stamps/StampSlot';
import * as styles from './DetailPage.css';

type Props = {
  category: ContentCategory;
  params: Promise<{ id: string }>;
};

export async function DetailPage(props: Props) {
  const t = await getT();
  return (
    <main className={styles.page}>
      <Suspense
        fallback={<p className={styles.missing}>{t('불러오는 중…')}</p>}
      >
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
async function RemovedNotice({ category }: { category: ContentCategory }) {
  const t = await getT();
  const isEvent = category === 'EVENT';
  return (
    <div className={styles.removed}>
      <h1 className={styles.removedTitle}>
        {t(
          isEvent
            ? '이 행사는 더 이상 제공되지 않습니다'
            : '이 장소는 더 이상 제공되지 않습니다',
        )}
      </h1>
      <p className={styles.removedText}>
        {t(
          isEvent
            ? '원본에서 이 행사 정보를 더 이상 제공하지 않아 보여 드릴 수 없습니다.'
            : '원본에서 이 장소 정보를 더 이상 제공하지 않아 보여 드릴 수 없습니다.',
        )}
      </p>
      <Link href={LIST_PATH[category]} className={buttonPrimary}>
        {t(`${CATEGORY_NOUN[category]} 둘러보기`)}
      </Link>
    </div>
  );
}

async function DetailContent({ category, params }: Props) {
  const t = await getT();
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

  const title = pickText(content.titleEn, content.titleKo, t.lang) ?? '';
  // 영어 화면에서는 현지에서 찾기 쉽게 국문 이름을 함께 보여 준다.
  const subtitle = t.lang === 'en' && content.titleEn ? content.titleKo : null;
  const overview = pickText(content.overviewEn, content.overviewKo, t.lang);
  const address = pickText(content.addressEn, content.addressKo, t.lang);
  const region = pickRegionShort(content.regionEn, content.regionKo, t.lang);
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
            listPath={LIST_PATH[category]}
            label={
              category === 'EVENT'
                ? t('축제 목록으로')
                : t(`${CATEGORY_NOUN[category]} 목록으로`)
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
                  {t(STATUS_LABEL[content.status])}
                </span>
              )}
              <ShareActions
                contentId={content.id}
                path={contentPath(category, content.id)}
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
                <dt className={styles.label}>{t('기간')}</dt>
                <dd className={styles.value}>{dates}</dd>
              </>
            )}
            {region && (
              <>
                <dt className={styles.label}>{t('지역')}</dt>
                <dd className={styles.value}>{region}</dd>
              </>
            )}
            {address && (
              <>
                <dt className={styles.label}>{t('주소')}</dt>
                <dd className={styles.value}>{address}</dd>
              </>
            )}
            {content.useTimeKo && (
              <>
                <dt className={styles.label}>{t('이용 시간')}</dt>
                <dd className={styles.valueText}>{content.useTimeKo}</dd>
              </>
            )}
            {content.useFeeKo && (
              <>
                <dt className={styles.label}>{t('요금')}</dt>
                <dd className={styles.valueText}>{content.useFeeKo}</dd>
              </>
            )}
            {content.restDateKo && (
              <>
                <dt className={styles.label}>{t('쉬는 날')}</dt>
                <dd className={styles.valueText}>{content.restDateKo}</dd>
              </>
            )}
            {content.homepage && (
              <>
                <dt className={styles.label}>{t('홈페이지')}</dt>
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
              {t('이용 시간, 요금, 쉬는 날은 원본이 제공한 내용 그대로입니다.')}
            </p>
          )}
          <Suspense fallback={null}>
            <StampSlot
              contentId={content.id}
              category={content.category}
              status={content.status ?? null}
            />
          </Suspense>

          {overview && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>{t('소개')}</h2>
              <p className={styles.text}>{overview}</p>
              {/* 영문 설명은 모두 자동(AI) 번역이라 안내하고, 국문 원문을 펼쳐 볼 수 있게 한다. */}
              {t.lang === 'en' && content.overviewEn && content.overviewKo && (
                <>
                  <p className={styles.translationNote}>
                    {t('한국어를 자동 번역한 것이라 오류가 있을 수 있습니다.')}
                  </p>
                  <details className={styles.original}>
                    <summary className={styles.originalSummary}>
                      {t('원문 보기(한국어)')}
                    </summary>
                    <p className={`${styles.text} ${styles.originalText}`}>
                      {content.overviewKo}
                    </p>
                  </details>
                </>
              )}
            </section>
          )}
        </div>
      </div>

      {content.latitude !== null &&
        content.longitude !== null &&
        isKoreanCoordinate(content.latitude, content.longitude) && (
          // 구분선과 위 여백은 묶음에 둔다(날씨를 못 가져와도 선이 남게).
          <div className={styles.location}>
            <Suspense fallback={null}>
              <WeatherForecast
                latitude={content.latitude}
                longitude={content.longitude}
              />
            </Suspense>
            <LocationMap
              latitude={content.latitude}
              longitude={content.longitude}
              title={title}
            />
          </div>
        )}

      <Suspense fallback={null}>
        <NearbyPlaces contentId={content.id} />
      </Suspense>

      <div className={styles.comments}>
        <Suspense
          fallback={
            <p className={styles.missing}>{t('댓글을 불러오는 중…')}</p>
          }
        >
          <CommentSection contentId={content.id} />
        </Suspense>
      </div>
    </>
  );
}
