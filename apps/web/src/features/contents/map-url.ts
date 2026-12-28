// 지도 공급자는 팀 확정 전이다. 임시로 API 키가 필요 없는 구글지도 임베드 주소를 쓴다.
// 이 주소는 구글이 문서로 보장하는 공식 방식이 아니라서 바뀌거나 막힐 수 있다.
// 정식 공개 전에는 공식 Maps Embed API(키 필요)로 옮기는 것을 검토한다.
// 공급자를 바꿀 때는 이 파일과 LocationMap.tsx만 바꾸면 된다.

// 위도·경도가 한국 범위 안인지. 잘못된 좌표로 엉뚱한 곳(바다 한가운데)을 보여 주지 않기 위해 확인한다.
export function isKoreanCoordinate(lat: number, lng: number): boolean {
  return lat >= 32 && lat <= 39.5 && lng >= 123.5 && lng <= 132.5;
}

// 마커를 가운데에 두는 임베드 주소. 화면 언어(hl)로 표시하고 확대 수준은 15(동네 단위)다.
export function embedMapUrl(
  lat: number,
  lng: number,
  lang: 'ko' | 'en',
): string {
  return `https://maps.google.com/maps?q=${lat.toFixed(6)},${lng.toFixed(6)}&z=15&hl=${lang}&output=embed`;
}

export function googleMapsUrl(lat: number, lng: number): string {
  return `https://www.google.com/maps?q=${lat},${lng}`;
}
