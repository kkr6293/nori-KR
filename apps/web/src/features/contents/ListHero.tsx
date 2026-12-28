import { getT } from '@/lib/i18n/server';
import * as styles from './ListHero.css';

type Props = {
  eyebrow: string;
  // 제목은 두 줄로 나눠 받는다.
  heading: [string, string];
  description: string;
};

// 목록 상단: 가로로 넓은 사진 한 장 위에 문구를 얹는다.
export async function ListHero({ eyebrow, heading, description }: Props) {
  const t = await getT();
  return (
    <header className={styles.hero}>
      {/* 정적 파일이라 next/image 대신 기본 img를 쓴다(이미지 호스트 정책 확정 전). */}
      {/* oxlint-disable-next-line nextjs/no-img-element */}
      <img
        src="/images/list-hero.jpg"
        alt={t('눈 덮인 소나무와 산에 둘러싸인 한국 전통 건물')}
        className={styles.image}
        fetchPriority="high"
      />
      <div className={styles.copy}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1 className={styles.heading}>
          {heading[0]}
          <br />
          {heading[1]}
        </h1>
        <p className={styles.sub}>{description}</p>
      </div>
    </header>
  );
}
