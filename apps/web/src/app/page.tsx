import { BestSection } from '@/features/home/BestSection';
import { FirstTimeGuide } from '@/features/home/FirstTimeGuide';
import { Hero } from '@/features/home/Hero';
import { PhotoBand } from '@/features/home/PhotoBand';
import { RecommendedRegions } from '@/features/home/RecommendedRegions';
import { Reviews } from '@/features/home/Reviews';
import { Snow } from '@/features/home/Snow';

// 메인 페이지: 전체 화면 배너 → 베스트(축제·여행지·맛집 선택) → 꽉 찬 사진 → 리뷰(최근 댓글) → 추천 지역(왼쪽 지도, 오른쪽 지역 버튼) → 처음 한국에 왔다면(가이드). 겨울에는 페이지 전체에 눈이 내린다.
// 다른 화면과 얽히지 않게 features/home에만 둔다.
export default function HomePage() {
  return (
    <>
      <Hero />
      <BestSection />
      <PhotoBand />
      <Reviews />
      <RecommendedRegions />
      <FirstTimeGuide />
      <Snow />
    </>
  );
}
