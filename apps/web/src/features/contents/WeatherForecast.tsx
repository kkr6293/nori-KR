import { getT } from '@/lib/i18n/server';
import { isKoreanCoordinate } from './map-url';
import { fetchWeather, weatherLabel, type DailyWeather } from './weather';
import * as styles from './WeatherForecast.css';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

function dayName(date: string, index: number) {
  if (index === 0) return '오늘';
  return WEEKDAYS[new Date(`${date}T00:00:00Z`).getUTCDay()]!;
}

type Props = { latitude: number; longitude: number };

// 지도 위의 7일 날씨. 좌표가 한국 밖이거나 예보를 못 가져오면 아무것도 그리지 않는다.
export async function WeatherForecast({ latitude, longitude }: Props) {
  const t = await getT();
  if (!isKoreanCoordinate(latitude, longitude)) return null;

  let days: DailyWeather[];
  try {
    days = await fetchWeather(latitude.toFixed(2), longitude.toFixed(2));
  } catch {
    return null;
  }
  if (days.length === 0) return null;

  return (
    <section className={styles.section} aria-labelledby="weather">
      <h2 id="weather" className={styles.title}>
        {t('이번 주 날씨')}
      </h2>
      <ul className={styles.list}>
        {days.map((day, i) => {
          const [icon, name] = weatherLabel(day.code);
          return (
            <li key={day.date} className={styles.day}>
              <span className={styles.name}>{t(dayName(day.date, i))}</span>
              <span className={styles.date}>
                {Number(day.date.slice(5, 7))}.{Number(day.date.slice(8))}
              </span>
              <span className={styles.icon} aria-hidden>
                {icon}
              </span>
              <span className={styles.sky}>{t(name)}</span>
              <span className={styles.temp}>
                {Math.round(day.max)}°{' '}
                <span className={styles.min}>{Math.round(day.min)}°</span>
              </span>
              <span className={styles.rain}>
                {day.rain !== null && t('강수 {n}%', { n: day.rain })}
              </span>
            </li>
          );
        })}
      </ul>
      <p className={styles.note}>
        {t('날씨 정보:')}{' '}
        <a
          href="https://open-meteo.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open-Meteo
        </a>
      </p>
    </section>
  );
}
