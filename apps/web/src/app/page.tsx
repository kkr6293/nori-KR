import { BestFestivals } from '@/features/home/BestFestivals';
import { Hero } from '@/features/home/Hero';

// 메인 페이지. 행사 목록은 /events로 옮겼고, 이 페이지는 따로 만드는 중이다(나중에 통째로 없어질 수 있어
// 다른 화면과 얽히지 않게 features/home에만 둔다).
export default function HomePage() {
  return (
    <>
      <Hero />
      <BestFestivals />
    </>
  );
}
