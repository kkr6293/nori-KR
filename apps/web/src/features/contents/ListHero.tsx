import * as styles from './ListHero.css';

type Props = {
  eyebrow: string;
  // 제목은 두 줄로 나눠 받는다.
  heading: [string, string];
  description: string;
};

// 목록 상단: 왼쪽 문구, 오른쪽 이미지(메인 배너 1번 사진의 가운데 건물을 확대).
export function ListHero({ eyebrow, heading, description }: Props) {
  return (
    <header className={styles.hero}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1 className={styles.heading}>
          {heading[0]}
          <br />
          {heading[1]}
        </h1>
        <p className={styles.sub}>{description}</p>
      </div>
      <div className={styles.media}>
        {/* 정적 파일이라 next/image 대신 기본 img를 쓴다(이미지 호스트 정책 확정 전). */}
        {/* oxlint-disable-next-line nextjs/no-img-element */}
        <img
          src="/images/hero-3.jpg"
          alt="A traditional Korean hall framed by pine trees and green hills"
          className={styles.image}
          fetchPriority="high"
        />
      </div>
    </header>
  );
}
