// 사이트 주소(메타 태그·sitemap의 절대 주소에 쓴다). 배포 주소가 정해지면 SITE_URL 환경변수로 바꾼다.
// 비밀값이 아니다. 없으면 로컬 개발 주소를 쓴다.
export const SITE_URL = (
  process.env.SITE_URL ?? 'http://localhost:3000'
).replace(/\/+$/, '');

export const SITE_NAME = 'Nori';
export const SITE_DESCRIPTION =
  'Discover festivals, events and places to visit in Korea, in English.';
