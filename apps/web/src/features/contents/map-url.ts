// 지도 공급자는 팀 확정 전이다. 임시로 키와 라이브러리가 필요 없는 OpenStreetMap 임베드를 쓴다.
// 공급자를 정하면 LocationMap.tsx만 바꾸면 된다.

// 위도·경도가 한국 범위 안인지. 잘못된 좌표로 엉뚱한 곳(바다 한가운데)을 보여 주지 않기 위해 확인한다.
export function isKoreanCoordinate(lat: number, lng: number): boolean {
  return lat >= 32 && lat <= 39.5 && lng >= 123.5 && lng <= 132.5;
}

// 마커를 가운데에 두는 임베드 주소. 보이는 범위는 약 900m x 1.1km.
export function embedMapUrl(lat: number, lng: number): string {
  const dLat = 0.005;
  const dLng = 0.0065;
  const bbox = [lng - dLng, lat - dLat, lng + dLng, lat + dLat]
    .map((n) => n.toFixed(5))
    .join(',');
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat.toFixed(5)},${lng.toFixed(5)}`;
}

export function googleMapsUrl(lat: number, lng: number): string {
  return `https://www.google.com/maps?q=${lat},${lng}`;
}
