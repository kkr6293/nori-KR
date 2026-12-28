import Link from 'next/link';
import { ContentRow, type ContentCardData } from '@/components/ContentRow';
import {
  STATUS_LABEL,
  formatDateRangeShort,
  pickRegionShort,
  pickText,
} from '@/features/contents/format';
import { listSummary } from '@/features/contents/list-summaries';
import { SaveHeart } from '@/features/contents/SaveHeart';
import type { Lang } from '@/lib/i18n/core';
import { CATEGORY_NOUN, contentPath } from '@/lib/content-path';
import { getT } from '@/lib/i18n/server';
import * as styles from './BestPanel.css';

const titleOf = (item: ContentCardData, lang: Lang) =>
  pickText(item.titleEn, item.titleKo, lang) ?? '';

// 왼쪽 절반은 큰 사진 하나, 오른쪽 절반은 목록 화면과 같은 행(ContentRow) 3개.
// 하트는 버튼이라 링크 안에 넣을 수 없어 링크 옆에 두고 사진 위에 겹친다.
export async function BestPanel({
  featured,
  items,
}: {
  featured: ContentCardData;
  items: ContentCardData[];
}) {
  const t = await getT();
  const region = pickRegionShort(featured.regionEn, featured.regionKo, t.lang);
  const summary = listSummary(featured.id, featured.category, region, t.lang);
  const dates = formatDateRangeShort(featured.startDate, featured.endDate);
  const label = featured.status
    ? t(STATUS_LABEL[featured.status])
    : t(`${CATEGORY_NOUN[featured.category]}#one`);

  return (
    <div className={styles.panel}>
      <div className={styles.featured}>
        <Link
          href={contentPath(featured.category, featured.id)}
          className={styles.featuredLink}
        >
          {featured.imageUrl && (
            // 이미지 호스트가 확정되지 않아 next/image 대신 기본 img를 쓴다.
            // oxlint-disable-next-line nextjs/no-img-element
            <img
              src={featured.imageUrl}
              alt=""
              loading="lazy"
              className={styles.featuredImage}
            />
          )}
          <div className={styles.featuredText}>
            <span className={styles.featuredBadge}>
              {[region, label].filter(Boolean).join(' · ')}
            </span>
            <h3 className={styles.featuredTitle}>
              {titleOf(featured, t.lang)}
            </h3>
            {summary && <p className={styles.featuredSub}>{summary}</p>}
            {dates && <p className={styles.featuredSub}>{dates}</p>}
          </div>
        </Link>
        <SaveHeart
          contentId={featured.id}
          title={titleOf(featured, t.lang)}
          className={styles.featuredHeart}
        />
      </div>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.id} className={styles.item}>
            <ContentRow item={item} />
            <SaveHeart
              contentId={item.id}
              title={titleOf(item, t.lang)}
              className={styles.itemHeart}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
