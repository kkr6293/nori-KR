import { getT } from '@/lib/i18n/server';
import * as styles from './Hero.css';

// 전체 화면 배너와 그 아래 빨간 띠. 문구는 사진 안에 들어 있다(2026-12-26).
// 이미지는 정적 파일이라 next/image 대신 기본 img를 쓴다(이미지 호스트 정책 확정 전).
export async function Hero() {
  const t = await getT();
  return (
    <>
      <section className={styles.hero} aria-label={t('환영합니다')}>
        {/* oxlint-disable-next-line nextjs/no-img-element */}
        <img
          src="/images/adieu-2026.jpg"
          alt={t(
            'LAST HOLIDAY in KOREA. KOREA에서 한 해 동안 가장 주목받은, 최대 혜택으로 만나보세요!',
          )}
          className={`${styles.photo} ${styles.photoActive} ${styles.focusCenter}`}
          fetchPriority="high"
        />
        <div className={styles.shade} />
      </section>
      {/* oxlint-disable-next-line nextjs/no-img-element */}
      <img
        src="/images/adieu-2026-band.jpg"
        alt={t('Adieu! 2026. 아듀! 2026, 노리가 준비한 한국 베스트 축제')}
        className={styles.band}
      />
    </>
  );
}
