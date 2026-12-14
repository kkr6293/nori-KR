import Link from 'next/link';
import type { ContentsQuery } from '@/gql/graphql';
import {
  STATUS_LABEL,
  formatDateRange,
  pickText,
} from '@/features/contents/format';
import * as styles from './ContentCard.css';

export type ContentCardData = ContentsQuery['contents']['items'][number];

export function ContentCard({ item }: { item: ContentCardData }) {
  const href = `/${item.category === 'EVENT' ? 'events' : 'places'}/${item.id}`;
  const title = pickText(item.titleEn, item.titleKo) ?? '';
  const region = pickText(item.regionEn, item.regionKo);
  const address = pickText(item.addressEn, item.addressKo);
  const dates = formatDateRange(item.startDate, item.endDate);

  return (
    <Link href={href} className={styles.card}>
      <div className={styles.media}>
        {item.imageUrl ? (
          // 이미지 호스트가 확정되지 않아 next/image 대신 기본 img를 쓴다.
          // oxlint-disable-next-line nextjs/no-img-element
          <img
            src={item.imageUrl}
            alt={title}
            loading="lazy"
            className={styles.image}
          />
        ) : (
          <div className={styles.placeholder}>No image</div>
        )}
        {item.status && (
          <span className={styles.statusBadge}>
            <span
              className={`${styles.dotBase} ${styles.dot[item.status]}`}
              aria-hidden
            />
            {STATUS_LABEL[item.status]}
          </span>
        )}
        {region && <span className={styles.regionBadge}>{region}</span>}
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        {dates && <p className={styles.meta}>{dates}</p>}
        {address && <p className={styles.meta}>{address}</p>}
      </div>
    </Link>
  );
}
