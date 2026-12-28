// 좌표 거리 계산(순수 함수). "주변 갈 만한 곳"에 쓴다.
export type Point = { latitude: number; longitude: number };

export const NEARBY_RADIUS_KM = 10;
export const NEARBY_DEFAULT_LIMIT = 4;
export const NEARBY_MAX_LIMIT = 12;

const EARTH_KM = 6371;
const KM_PER_LAT_DEGREE = 111.32;
const rad = (deg: number) => (deg * Math.PI) / 180;

// 두 좌표 사이의 직선거리(km, 하버사인). 실제 이동 거리는 이보다 길다.
export function distanceKm(a: Point, b: Point): number {
  const dLat = rad(b.latitude - a.latitude);
  const dLng = rad(b.longitude - a.longitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.latitude)) *
      Math.cos(rad(b.latitude)) *
      Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_KM * Math.asin(Math.sqrt(h));
}

// DB에서 먼저 좁혀 올 사각형 범위(반경을 감싼다).
export function boundingBox(center: Point, radiusKm: number) {
  const lat = radiusKm / KM_PER_LAT_DEGREE;
  const lng = radiusKm / (KM_PER_LAT_DEGREE * Math.cos(rad(center.latitude)));
  return {
    minLat: center.latitude - lat,
    maxLat: center.latitude + lat,
    minLng: center.longitude - lng,
    maxLng: center.longitude + lng,
  };
}
