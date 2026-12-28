import Link from 'next/link';
import {
  pickRegionShort,
  pickText,
  REGION_OPTIONS,
} from '@/features/contents/format';
import { CATEGORY_NOUN, contentPath } from '@/lib/content-path';
import * as mypage from '@/features/mypage/MyPage.css';
import { getT } from '@/lib/i18n/server';
import { fetchMyStamps } from './api';
import { formatStampDate } from './format';
import { KoreaMap } from './KoreaMap';
import * as styles from './StampBoard.css';

// 마이페이지의 "내 도장": 지역 도장판과 받은 도장 목록.
export async function StampBoard() {
  const t = await getT();
  const stamps = await fetchMyStamps().catch(() => null);
  if (!stamps) {
    return (
      <section className={mypage.card}>
        <p className={mypage.empty} role="alert">
          {t('도장을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.')}
        </p>
      </section>
    );
  }

  const counts = new Map<string, number>();
  for (const stamp of stamps) {
    // 도장판의 지역 키는 언어와 상관없이 국문 짧은 이름이다.
    const region = pickRegionShort(null, stamp.regionKo, 'ko');
    if (region) counts.set(region, (counts.get(region) ?? 0) + 1);
  }
  const visited = REGION_OPTIONS.filter((r) => counts.has(r.label)).length;

  return (
    <>
      <section className={mypage.card} aria-labelledby="board">
        <h2 id="board" className={mypage.cardTitle}>
          {t('지역 도장판')}
        </h2>
        <p className={mypage.sub}>
          {t('{total}곳 중 {visited}곳 방문 · 도장 {stamps}개', {
            total: REGION_OPTIONS.length,
            visited,
            stamps: stamps.length,
          })}
        </p>
        <KoreaMap counts={counts} />
      </section>

      <section className={mypage.card} aria-labelledby="stamps">
        <h2 id="stamps" className={mypage.cardTitle}>
          {t('받은 도장')}
        </h2>
        {stamps.length === 0 ? (
          <p className={mypage.empty}>
            {t(
              '아직 도장이 없어요. 장소에 가서 상세 화면의 “방문 도장 받기”를 눌러 보세요.',
            )}
          </p>
        ) : (
          <ul className={styles.list}>
            {stamps.map((stamp) => {
              const title = pickText(
                stamp.titleEn ?? null,
                stamp.titleKo,
                t.lang,
              );
              const region = pickRegionShort(null, stamp.regionKo, t.lang);
              const body = (
                <>
                  <span className={styles.seal} aria-hidden>
                    {region ?? t('놀이')}
                  </span>
                  <span className={styles.sealTitle}>{title}</span>
                  <span className={styles.sealSub}>
                    {t(`${CATEGORY_NOUN[stamp.category]}#one`)} ·{' '}
                    {formatStampDate(stamp.createdAt)}
                  </span>
                </>
              );
              return (
                <li key={stamp.contentId}>
                  {stamp.isPublic ? (
                    <Link
                      href={contentPath(stamp.category, stamp.contentId)}
                      className={styles.item}
                    >
                      {body}
                    </Link>
                  ) : (
                    <span className={styles.item}>{body}</span>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
}
