// 시연용 댓글을 추가한다. 기존 데이터는 지우지 않고(db:seed와 다르다), 이미 있는 것은 건너뛴다.
// 수집한 TourAPI 콘텐츠는 그대로 두고, 상세 화면에 댓글이 보이도록 회원 몇 명과 댓글을 넣는다.
// 실행: pnpm --filter api db:seed:comments
import { db } from '#prisma/db.js';
import { config } from '#config';

if (config.NODE_ENV === 'production') {
  throw new Error('운영 환경에서는 시드를 실행하지 않는다.');
}

const avatar = (seed: string) => `https://picsum.photos/seed/${seed}/200/200`;

// 시연용 가짜 회원(Google 계정이 아님)
const DEMO_USERS = [
  {
    googleId: 'seed-google-traveler',
    email: 'traveler@example.com',
    displayName: 'Alex Traveler',
    pictureUrl: avatar('alex'),
  },
  {
    googleId: 'seed-google-mina',
    email: 'mina@example.com',
    displayName: 'Mina Park',
    pictureUrl: avatar('mina'),
  },
  {
    googleId: 'seed-google-lucas',
    email: 'lucas@example.com',
    displayName: 'Lucas Meyer',
    pictureUrl: avatar('lucas'),
  },
  {
    googleId: 'seed-google-sofia',
    email: 'sofia@example.com',
    displayName: 'Sofia Rossi',
    pictureUrl: avatar('sofia'),
  },
  {
    googleId: 'seed-google-emma',
    email: 'emma@example.com',
    displayName: 'Emma Clarke',
    pictureUrl: avatar('emma'),
  },
  {
    googleId: 'seed-google-kenji',
    email: 'kenji@example.com',
    displayName: 'Kenji Tanaka',
    pictureUrl: avatar('kenji'),
  },
  {
    googleId: 'seed-google-priya',
    email: 'priya@example.com',
    displayName: 'Priya Nair',
    pictureUrl: avatar('priya'),
  },
  {
    googleId: 'seed-google-daniel',
    email: 'daniel@example.com',
    displayName: 'Daniel Brown',
    pictureUrl: avatar('daniel'),
  },
] as const;

// [콘텐츠 ID, 작성자 googleId, 며칠 전, 내용]
const COMMENTS: [number, string, number, string][] = [
  [
    16138,
    'seed-google-mina',
    6,
    'Saw this last weekend. The live painting is really fun to watch!',
  ],
  [
    16138,
    'seed-google-lucas',
    3,
    'Is it okay to bring kids? Looking at the poster it seems family friendly.',
  ],
  [
    16138,
    'seed-google-traveler',
    1,
    'Went with friends, about 90 minutes. Highly recommend booking ahead.',
  ],
  [
    16138,
    'seed-google-sofia',
    8,
    'The artists were so talented. I could have watched all afternoon.',
  ],
  [
    16138,
    'seed-google-mina',
    9,
    'Great spot for photos, especially near the stage. Come early for a front seat.',
  ],
  [
    16138,
    'seed-google-lucas',
    10,
    'Easy to find, just a short walk from City Hall station.',
  ],
  [
    16138,
    'seed-google-traveler',
    11,
    'Fun for a rainy day since it is mostly indoors.',
  ],
  [
    16138,
    'seed-google-sofia',
    12,
    'Tickets sold out quickly on the weekend, so book ahead.',
  ],
  [
    15582,
    'seed-google-sofia',
    5,
    'The drone and laser show at Gwangalli is stunning. Bring a jacket, it gets windy.',
  ],
  [
    15582,
    'seed-google-traveler',
    2,
    'Best spot is near the cafes on the beach road. Arrive early!',
  ],
  [
    15607,
    'seed-google-mina',
    4,
    'A calm, beautiful performance. Great way to experience traditional music.',
  ],
  [
    15642,
    'seed-google-lucas',
    7,
    'Does anyone know what time the beacon fire ceremony starts?',
  ],
  [
    15642,
    'seed-google-sofia',
    6,
    'I think it is around noon, but check the official page to be sure.',
  ],
  [
    16383,
    'seed-google-traveler',
    2,
    'Colorful and very photogenic. Plan about an hour.',
  ],
  [
    16365,
    'seed-google-sofia',
    1,
    'The old photographs are incredible. The light in the black-and-white prints is amazing.',
  ],
];

const DAY = 24 * 60 * 60 * 1000;

const userIds = new Map<string, number>();
for (const u of DEMO_USERS) {
  const found = await db.orm.public.User.first({ googleId: u.googleId });
  const user =
    found ?? (await db.orm.public.User.create({ ...u, role: 'user' }));
  userIds.set(u.googleId, user.id);
}

let added = 0;
let skipped = 0;
for (const [contentId, googleId, daysAgo, body] of COMMENTS) {
  const userId = userIds.get(googleId)!;
  const content = await db.orm.public.Content.first({ id: contentId });
  if (!content) {
    skipped += 1;
    continue;
  }
  const exists = await db.orm.public.Comment.where((c) =>
    c.contentId.eq(contentId),
  )
    .where((c) => c.userId.eq(userId))
    .where((c) => c.body.eq(body))
    .first();
  if (exists) {
    skipped += 1;
    continue;
  }
  const createdAt = new Date(Date.now() - daysAgo * DAY);
  await db.orm.public.Comment.create({
    contentId,
    userId,
    body,
    createdAt,
    // 시드 댓글이 "(edited)"로 보이지 않도록 수정 시각을 작성 시각과 같게 둔다.
    updatedAt: createdAt,
  });
  added += 1;
}

// 목록 첫 화면의 카드마다 댓글을 같은 개수(기본 9개)로 채운다.
// 대상 콘텐츠 ID를 COMMENT_TARGET_IDS(쉼표로 구분)로 주면 실행한다. 이미 있는 댓글 수를 세어 모자란 만큼만 넣는다.
// 예: COMMENT_TARGET_IDS=16138,15582 COMMENTS_PER_CARD=9 pnpm --filter api db:seed:comments
const GENERIC_COMMENTS = [
  'Went on a weekday afternoon and it was not crowded at all. Really enjoyed it.',
  'Easy to get to by subway, and the signs in English helped a lot.',
  'Great for photos! The light was beautiful in the late afternoon.',
  'I came with my parents and they loved it. Plenty of places to sit and rest.',
  'Worth the trip. I would plan about an hour or two here.',
  'The staff were friendly and tried their best to help in English.',
  'Check the official page before you go because the schedule can change.',
  'Free to enter, which was a nice surprise. Bring a jacket if you go in the evening.',
  'Perfect stop between other sights nearby. Combine it with a nice lunch around here.',
  'A little busy on the weekend, so I recommend going earlier in the day.',
  'Loved the atmosphere, very different from what I expected as a first time visitor.',
  'We stayed longer than planned. Would happily come back next season.',
  'Good for families. My kids had a great time and so did we.',
  'Nice local vibe and lots of food stalls close by. Try the street snacks!',
  'Took the bus from the station and it was straightforward. Pretty views on the way.',
  'Not much English information on site, but it was still easy to enjoy.',
];
const PER_CARD = Number(process.env.COMMENTS_PER_CARD ?? 9);
const targetIds = (process.env.COMMENT_TARGET_IDS ?? '')
  .split(',')
  .map((v) => Number(v.trim()))
  .filter((n) => Number.isInteger(n) && n > 0);
const allUserIds = DEMO_USERS.map((u) => userIds.get(u.googleId)!);

let topped = 0;
for (const [cardIndex, contentId] of targetIds.entries()) {
  const content = await db.orm.public.Content.first({ id: contentId });
  if (!content) continue;
  const { total } = await db.orm.public.Comment.where({ contentId }).aggregate(
    (a) => ({ total: a.count() }),
  );
  for (let i = total; i < PER_CARD; i += 1) {
    // 카드마다 문구와 작성자 순서가 달라지게 돌린다.
    const body =
      GENERIC_COMMENTS[(cardIndex * 5 + i * 3) % GENERIC_COMMENTS.length]!;
    const userId = allUserIds[(cardIndex + i * 3) % allUserIds.length]!;
    const sameExists = await db.orm.public.Comment.where((c) =>
      c.contentId.eq(contentId),
    )
      .where((c) => c.body.eq(body))
      .first();
    if (sameExists) continue;
    const createdAt = new Date(
      Date.now() - (1 + ((cardIndex + i * 2) % 14)) * DAY - i * 3_600_000,
    );
    await db.orm.public.Comment.create({
      contentId,
      userId,
      body,
      createdAt,
      updatedAt: createdAt,
    });
    topped += 1;
  }
}
if (targetIds.length > 0) {
  // eslint-disable-next-line no-console
  console.log(
    `카드별 댓글 채우기: ${targetIds.length}개 카드, 추가 ${topped}건`,
  );
}

// eslint-disable-next-line no-console
console.log(`댓글 시드 완료: 추가 ${added}건, 건너뜀 ${skipped}건`);
await db.close();
