import Image from 'next/image';
import { getT } from '@/lib/i18n/server';
import * as styles from './PhotoBand.css';

// 베스트 목록 아래에 화면 너비를 꽉 채우는 사진과 짧은 문구.
export async function PhotoBand() {
  const t = await getT();
  return (
    <section className={styles.band} aria-labelledby="photo-band">
      <Image
        src="/images/coast-band.jpg"
        alt=""
        fill
        sizes="100vw"
        className={styles.photo}
      />
      <p className={styles.label}>Nori Korea</p>
      <h2 id="photo-band" className={styles.title}>
        {t('오늘의 축제에서')}
        <br />
        {t('내일의 여행지까지')}
      </h2>
    </section>
  );
}
