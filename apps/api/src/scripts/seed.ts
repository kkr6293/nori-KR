// 로컬 개발용 샘플 데이터. 기존 Content/User/Comment 데이터를 모두 지우고 다시 넣는다.
// 실행: pnpm --filter api db:seed
import { db } from '#prisma/db.js';
import { config } from '#config';

if (config.NODE_ENV === 'production') {
  throw new Error('운영 환경에서는 시드를 실행하지 않는다.');
}

// 한국 시간(KST) 기준 오늘 날짜에서 days일 이동한 달력 날짜 (YYYY-MM-DD)
const kstDate = (days: number): string => {
  const kstNow = new Date(Date.now() + 9 * 60 * 60 * 1000);
  kstNow.setUTCDate(kstNow.getUTCDate() + days);
  return kstNow.toISOString().slice(0, 10);
};

const img = (seed: string) => `https://picsum.photos/seed/${seed}/800/600`;

const events = [
  // 진행 중: 시작일 지남, 종료일 안 지남
  {
    sourceId: 'seed-event-1',
    titleKo: '서울 빛 축제',
    titleEn: 'Seoul Festival of Lights',
    overviewEn: 'Night light installations along the Cheonggyecheon stream.',
    regionKo: '서울',
    regionEn: 'Seoul',
    startDate: kstDate(-5),
    endDate: kstDate(10),
    latitude: 37.5696,
    longitude: 126.9784,
  },
  {
    sourceId: 'seed-event-2',
    titleKo: '부산 바다 불꽃 축제',
    titleEn: 'Busan Sea Fireworks Festival',
    overviewEn: 'Fireworks over Gwangalli beach.',
    regionKo: '부산',
    regionEn: 'Busan',
    startDate: kstDate(-1),
    endDate: kstDate(2),
    latitude: 35.1532,
    longitude: 129.1187,
  },
  // 종료일이 오늘: 오늘까지는 진행 중, 다음 날 0시부터 종료
  {
    sourceId: 'seed-event-3',
    titleKo: '전주 한옥 야행',
    titleEn: 'Jeonju Hanok Night Walk',
    overviewEn: 'Evening tours of the Hanok Village.',
    regionKo: '전북',
    regionEn: 'Jeonbuk',
    startDate: kstDate(-3),
    endDate: kstDate(0),
    latitude: 35.8151,
    longitude: 127.153,
  },
  // 예정
  {
    sourceId: 'seed-event-4',
    titleKo: '강릉 커피 축제',
    titleEn: 'Gangneung Coffee Festival',
    overviewEn: 'Coffee tastings and roasting workshops by the sea.',
    regionKo: '강원',
    regionEn: 'Gangwon',
    startDate: kstDate(7),
    endDate: kstDate(10),
    latitude: 37.7519,
    longitude: 128.8761,
  },
  {
    sourceId: 'seed-event-5',
    titleKo: '제주 유채꽃 축제',
    titleEn: 'Jeju Canola Flower Festival',
    overviewEn: 'Fields of yellow canola flowers.',
    regionKo: '제주',
    regionEn: 'Jeju',
    startDate: kstDate(30),
    endDate: kstDate(45),
    latitude: 33.4996,
    longitude: 126.5312,
  },
  // 종료일 없음: 시작일 하루만 진행. 오늘 시작이므로 진행 중
  {
    sourceId: 'seed-event-6',
    titleKo: '수원 화성 야간 개장',
    titleEn: 'Suwon Hwaseong Night Opening',
    overviewEn: 'One-day night opening of the fortress.',
    regionKo: '경기',
    regionEn: 'Gyeonggi',
    startDate: kstDate(0),
    endDate: null,
    latitude: 37.2866,
    longitude: 127.0119,
  },
  // 종료
  {
    sourceId: 'seed-event-7',
    titleKo: '안동 탈춤 페스티벌',
    titleEn: 'Andong Mask Dance Festival',
    overviewEn: 'Traditional mask dance performances.',
    regionKo: '경북',
    regionEn: 'Gyeongbuk',
    startDate: kstDate(-30),
    endDate: kstDate(-20),
    latitude: 36.5684,
    longitude: 128.7294,
  },
].map((e, i) => ({
  ...e,
  sourceType: 15,
  category: 'event' as const,
  imageUrl: i === 4 ? null : img(e.sourceId),
  sourceModifiedAt: new Date(Date.now() - i * 24 * 60 * 60 * 1000),
}));

const places = [
  ['경복궁', 'Gyeongbokgung Palace', '서울', 'Seoul', 12, 37.5796, 126.977],
  ['N서울타워', 'N Seoul Tower', '서울', 'Seoul', 12, 37.5512, 126.9882],
  ['해운대 해수욕장', 'Haeundae Beach', '부산', 'Busan', 12, 35.1587, 129.1604],
  ['성산일출봉', 'Seongsan Ilchulbong', '제주', 'Jeju', 12, 33.458, 126.9425],
  [
    '국립중앙박물관',
    'National Museum of Korea',
    '서울',
    'Seoul',
    14,
    37.5239,
    126.9804,
  ],
  [
    '전주 국립무형유산원',
    'National Intangible Heritage Center',
    '전북',
    'Jeonbuk',
    14,
    35.8128,
    127.1546,
  ],
].map(([titleKo, titleEn, regionKo, regionEn, sourceType, lat, lng], i) => ({
  sourceId: `seed-place-${i + 1}`,
  sourceType: sourceType as number,
  category: 'place' as const,
  titleKo: titleKo as string,
  titleEn: titleEn as string,
  overviewEn: `${titleEn}, one of the places to visit in Korea.`,
  regionKo: regionKo as string,
  regionEn: regionEn as string,
  latitude: lat as number,
  longitude: lng as number,
  // 이미지가 없는 여행지도 한 건 둔다(이미지 보유 우선 정렬 확인용)
  imageUrl: i === 5 ? null : img(`seed-place-${i + 1}`),
  sourceModifiedAt: new Date(Date.now() - (i + 1) * 3 * 24 * 60 * 60 * 1000),
}));

// 이전 데이터 삭제 (댓글 → 콘텐츠·회원 순서)
await db.orm.public.Comment.where((c) => c.id.gt(0)).deleteAll();
await db.orm.public.Content.where((c) => c.id.gt(0)).deleteAll();
await db.orm.public.User.where((u) => u.id.gt(0)).deleteAll();

const admin = await db.orm.public.User.create({
  googleId: 'seed-google-admin',
  email: 'admin@example.com',
  displayName: 'Nori Admin',
  pictureUrl: null,
  role: 'admin',
});
const traveler = await db.orm.public.User.create({
  googleId: 'seed-google-traveler',
  email: 'traveler@example.com',
  displayName: 'Alex Traveler',
  pictureUrl: img('alex'),
  role: 'user',
});

const contents = [];
for (const c of [...events, ...places]) {
  contents.push(await db.orm.public.Content.create(c));
}

const first = contents[0]!;
const second = contents[1]!;
await db.orm.public.Comment.create({
  contentId: first.id,
  userId: traveler.id,
  body: 'Went last night. The lights along the stream are beautiful!',
});
await db.orm.public.Comment.create({
  contentId: first.id,
  userId: admin.id,
  body: 'Tip: it gets crowded after 8pm.',
});
await db.orm.public.Comment.create({
  contentId: second.id,
  userId: traveler.id,
  body: 'Is there a good spot to watch from?',
});

// eslint-disable-next-line no-console
console.log(`시드 완료: 콘텐츠 ${contents.length}건, 회원 2명, 댓글 3건`);
await db.close();
