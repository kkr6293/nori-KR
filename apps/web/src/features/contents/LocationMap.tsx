import { embedMapUrl, googleMapsUrl, isKoreanCoordinate } from './map-url';
import * as styles from './DetailPage.css';

type Props = { latitude: number; longitude: number; title: string };

// 상세 페이지의 위치 지도. 좌표가 없거나 한국 밖이면 아무것도 그리지 않는다.
export function LocationMap({ latitude, longitude, title }: Props) {
  if (!isKoreanCoordinate(latitude, longitude)) return null;
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>Location</h2>
      <iframe
        className={styles.map}
        title={`Map showing the location of ${title}`}
        src={embedMapUrl(latitude, longitude)}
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
          View on Google Maps
        </a>
        <span className={styles.credit}>© OpenStreetMap contributors</span>
      </p>
    </section>
  );
}
