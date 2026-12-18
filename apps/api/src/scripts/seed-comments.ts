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

// eslint-disable-next-line no-console
console.log(`댓글 시드 완료: 추가 ${added}건, 건너뜀 ${skipped}건`);
await db.close();
