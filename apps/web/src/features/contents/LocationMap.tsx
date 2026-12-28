import { getT } from '@/lib/i18n/server';
import { embedMapUrl, googleMapsUrl, isKoreanCoordinate } from './map-url';
import * as styles from './DetailPage.css';

type Props = { latitude: number; longitude: number; title: string };

// 상세 페이지의 위치 지도. 좌표가 없거나 한국 밖이면 아무것도 그리지 않는다.
export async function LocationMap({ latitude, longitude, title }: Props) {
  const t = await getT();
  if (!isKoreanCoordinate(latitude, longitude)) return null;
  return (
    <section>
      <h2 className={styles.sectionTitle}>{t('위치')}</h2>
      <iframe
        className={styles.map}
        title={t('{title} 위치 지도', { title })}
        src={embedMapUrl(latitude, longitude, t.lang)}
        loading="lazy"
        referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-same-origin"
      />
      <p className={styles.mapLinks}>
        <a
          className={styles.link}
          href={googleMapsUrl(latitude, longitude)}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t('Google 지도에서 보기')}
        </a>
      </p>
    </section>
  );
}
