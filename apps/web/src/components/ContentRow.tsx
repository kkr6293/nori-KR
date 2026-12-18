import Link from 'next/link';
import { listSummary } from '@/features/contents/list-summaries';
import {
  formatDateRangeShort,
  pickRegionShort,
  pickText,
} from '@/features/contents/format';
import type { ContentsQuery } from '@/gql/graphql';
import * as styles from './ContentRow.css';

// 가로 행 카드: 왼쪽에 제목·보조 문구·날짜 · 지역·버튼, 오른쪽에 이미지.
// 행 전체가 링크 하나라서 버튼 모양은 글자(span)로만 그린다.
export type ContentCardData = ContentsQuery['contents']['items'][number];

export function ContentRow({ item }: { item: ContentCardData }) {
  const href = `/${item.category === 'EVENT' ? 'events' : 'places'}/${item.id}`;
  const title = pickText(item.titleEn, item.titleKo) ?? '';
  const region = pickRegionShort(item.regionEn, item.regionKo);
  const summary = listSummary(item.id, item.category, region);
  const dates = formatDateRangeShort(item.startDate, item.endDate);

  return (
    <Link href={href} className={styles.row}>
      <div className={styles.text}>
        <h3 className={styles.title}>{title}</h3>
        {summary && <p className={styles.sub}>{summary}</p>}
        <p className={styles.meta}>
          {[dates, region].filter(Boolean).join(' · ')}
        </p>
        <span className={styles.button}>View details</span>
      </div>
      <div className={styles.media}>
        {item.imageUrl ? (
          // oxlint-disable-next-line nextjs/no-img-element
          <img
            src={item.imageUrl}
            alt=""
            loading="lazy"
            className={styles.image}
          />
        ) : (
          <div className={styles.placeholder}>No image</div>
        )}
      </div>
    </Link>
  );
}
