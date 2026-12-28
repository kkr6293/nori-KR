import { CardCarousel } from '@/components/CardCarousel';
import { ContentCard } from '@/components/ContentCard';
import { getT } from '@/lib/i18n/server';
import { fetchNearby } from './api';
import * as styles from './NearbyPlaces.css';

// 1km 미만은 10m 단위의 m, 그 이상은 소수 한 자리 km
const formatDistance = (km: number) =>
  km < 1 ? `${Math.max(Math.round(km * 100) * 10, 10)}m` : `${km.toFixed(1)}km`;

// 상세의 "주변 갈 만한 곳": 가까운 여행지 12개까지. 덤 정보라 없거나 조회에 실패하면 칸을 숨긴다.
export async function NearbyPlaces({ contentId }: { contentId: number }) {
  const t = await getT();
  const items = await fetchNearby(contentId).catch(() => []);
  if (items.length === 0) return null;

  return (
    <section className={styles.section} aria-labelledby="nearby">
      <h2 id="nearby" className={styles.title}>
        {t('주변 갈 만한 곳')}
      </h2>
      <p className={styles.note}>{t('거리는 직선거리예요.')}</p>
      <CardCarousel itemLabel="장소">
        {items.map(({ content, distanceKm }) => (
          <ContentCard
            key={content.id}
            item={content}
            distance={formatDistance(distanceKm)}
          />
        ))}
      </CardCarousel>
    </section>
  );
}
