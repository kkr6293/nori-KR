import { fetchContents } from '@/features/contents/api';
import {
  STATUS_LABEL,
  formatDateRange,
  pickText,
} from '@/features/contents/format';
import { HeroCarousel, type HeroSlide } from './HeroCarousel';
import * as styles from './Hero.css';

const SLIDE_COUNT = 6;

// 진행 중인 행사 중 사진이 있는 것을 배너 슬라이드로 보여 준다.
export async function HeroBanner() {
  let slides: HeroSlide[] = [];
  try {
    const page = await fetchContents({ category: 'EVENT', status: 'ONGOING' });
    slides = page.items
      .filter((item) => item.imageUrl)
      .slice(0, SLIDE_COUNT)
      .map((item) => {
        const region = pickText(item.regionEn, item.regionKo);
        return {
          id: item.id,
          href: `/events/${item.id}`,
          title: pickText(item.titleEn, item.titleKo) ?? '',
          kicker: [item.status && STATUS_LABEL[item.status], region]
            .filter(Boolean)
            .join(' · '),
          meta: formatDateRange(item.startDate, item.endDate),
          imageUrl: item.imageUrl!,
        };
      });
  } catch {
    // 배너를 못 불러와도 아래 목록과 헤더는 보여야 하므로 기본 배너로 대체한다.
  }
  return slides.length > 0 ? (
    <HeroCarousel slides={slides} />
  ) : (
    <HeroFallback />
  );
}

// 행사를 불러오지 못했거나 사진 있는 행사가 없을 때. 투명 헤더가 읽히도록 어두운 배경을 유지한다.
export function HeroFallback() {
  return (
    <section className={styles.hero} aria-label="Welcome">
      <div className={styles.fallbackText}>
        <p className={styles.kicker}>Nori</p>
        <p className={styles.title}>Discover festivals and places in Korea</p>
      </div>
    </section>
  );
}

// 불러오는 동안 같은 높이의 빈 배너를 보여 줘서 화면이 밀리지 않게 한다.
export function HeroSkeleton() {
  return <section className={styles.hero} aria-hidden />;
}
