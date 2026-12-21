import { BestFestivals } from '@/features/home/BestFestivals';
import { Hero } from '@/features/home/Hero';

// 메인 페이지: 전체 화면 배너 + 베스트 축제(2026-12-21 다시 만듦, 2026-12-18에 /events로 보내도록 없앴던 것).
// 다른 화면과 얽히지 않게 features/home에만 둔다.
export default function HomePage() {
  return (
    <>
      <Hero />
      <BestFestivals />
    </>
  );
}
