import { cacheLife } from 'next/cache';

// 7일 날씨 예보. Open-Meteo(https://open-meteo.com, CC BY 4.0)를 쓴다. 키와 가입이 필요 없고,
// 무료 사용은 비상업 용도에 한한다. 보내는 정보는 장소의 좌표(소수 둘째 자리)뿐이다.

export type DailyWeather = {
  date: string;
  code: number;
  max: number;
  min: number;
  // 강수 확률(%), 없으면 null
  rain: number | null;
};

type Response = {
  daily?: {
    time: string[];
    weather_code: (number | null)[];
    temperature_2m_max: (number | null)[];
    temperature_2m_min: (number | null)[];
    precipitation_probability_max: (number | null)[];
  };
};

// 실패하면 예외를 던진다(실패 결과가 기억되지 않게 잡는 것은 부르는 쪽에서 한다).
export async function fetchWeather(
  latitude: string,
  longitude: string,
): Promise<DailyWeather[]> {
  'use cache';
  cacheLife('hours');

  const query = new URLSearchParams({
    latitude,
    longitude,
    daily:
      'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
    timezone: 'Asia/Seoul',
    forecast_days: '7',
  });
  const res = await fetch(`https://api.open-meteo.com/v1/forecast?${query}`, {
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`weather ${res.status}`);
  const { daily } = (await res.json()) as Response;
  if (!daily) throw new Error('weather: no data');

  return daily.time.flatMap((date, i) => {
    const code = daily.weather_code[i];
    const max = daily.temperature_2m_max[i];
    const min = daily.temperature_2m_min[i];
    if (typeof code !== 'number' || typeof max !== 'number') return [];
    if (typeof min !== 'number') return [];
    const rain = daily.precipitation_probability_max[i] ?? null;
    return [{ date, code, max, min, rain }];
  });
}

// WMO 날씨 코드 → [그림, 이름]
export function weatherLabel(code: number): [string, string] {
  if (code === 0) return ['☀️', '맑음'];
  if (code <= 2) return ['🌤️', '구름 조금'];
  if (code === 3) return ['☁️', '흐림'];
  if (code <= 48) return ['🌫️', '안개'];
  if (code <= 57) return ['🌦️', '이슬비'];
  if (code <= 67) return ['🌧️', '비'];
  if (code <= 77) return ['❄️', '눈'];
  if (code <= 82) return ['🌧️', '소나기'];
  if (code <= 86) return ['🌨️', '소낙눈'];
  return ['⛈️', '뇌우'];
}
