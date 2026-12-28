import { contentPath } from '@/lib/content-path';
import type { ContentCategory } from '@/gql/graphql';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ContentCard } from '@/components/ContentCard';
import { fetchMe } from '@/features/auth/api';
import { fetchContents } from '@/features/contents/api';
import { pickText } from '@/features/contents/format';
import { fetchMyStamps } from '@/features/stamps/api';
import { StampBoard } from '@/features/stamps/StampBoard';
import { getT } from '@/lib/i18n/server';
import { fetchMyComments } from './api';
import { SavedSection } from './SavedSection';
import { Schedule } from './Schedule';
import { SidebarMenu } from './SidebarMenu';
import * as styles from './MyPage.css';

// 마이페이지: 왼쪽에 프로필·메뉴, 오른쪽에 카드형 칸(활동 요약, 저장한 곳, 추천 축제, 내 댓글, 여행지 안내).
// 로그인한 회원만 볼 수 있다.
export async function MyPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const t = await getT();
  const me = await fetchMe();
  if (!me) redirect('/login?returnTo=%2Fmypage');

  const [comments, festivals, stamps] = await Promise.all([
    fetchMyComments().catch(() => null),
    fetchContents({ category: 'EVENT', status: 'ONGOING' }).catch(() => null),
    fetchMyStamps().catch(() => null),
  ]);
  // 왼쪽 메뉴의 "내 일정"(?tab=schedule), "내 도장"(?tab=stamps)이면 오른쪽에 그 화면만 보여 준다.
  const rawTab = (await searchParams).tab;
  const tab =
    rawTab === 'schedule' || rawTab === 'stamps' ? rawTab : 'activity';
  const commentCount = comments?.totalCount ?? 0;
  const recommended = festivals?.items.slice(0, 4) ?? [];

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <div className={`${styles.sideCard} ${styles.profile}`}>
          {me.pictureUrl ? (
            // oxlint-disable-next-line nextjs/no-img-element -- 외부(Google) 프로필 사진이라 next/image를 쓰지 않는다.
            <img
              className={styles.avatar}
              src={me.pictureUrl}
              alt=""
              referrerPolicy="no-referrer"
            />
          ) : (
            <span className={styles.avatar} aria-hidden="true">
              {me.displayName.slice(0, 1).toUpperCase()}
            </span>
          )}
          <p className={styles.name}>{me.displayName}</p>
          <p className={styles.sub}>{t('Google 계정으로 로그인')}</p>
        </div>
        <SidebarMenu
          commentCount={commentCount}
          stampCount={stamps?.length ?? 0}
          tab={tab}
        />
        <Link href="/events" className={styles.banner}>
          <strong>{t('오늘 뭐 하지?')}</strong>
          <span>{t('진행 중인 축제 보기 ›')}</span>
        </Link>
      </aside>

      <div className={styles.main}>
        {tab === 'schedule' ? (
          <Schedule />
        ) : tab === 'stamps' ? (
          <StampBoard />
        ) : (
          <>
            <SavedSection commentCount={commentCount} />

            {recommended.length > 0 && (
              <section className={styles.card} aria-labelledby="recommended">
                <h2 id="recommended" className={styles.cardTitle}>
                  {t('추천 축제')}
                </h2>
                <ul className={styles.grid}>
                  {recommended.map((item) => (
                    <li key={item.id}>
                      <ContentCard item={item} />
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section
              id="comments"
              className={styles.card}
              aria-labelledby="comments-title"
            >
              <h2 id="comments-title" className={styles.cardTitle}>
                {t('내 댓글')}
              </h2>
              {!comments ? (
                <p className={styles.empty} role="alert">
                  {t('댓글을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.')}
                </p>
              ) : comments.items.length === 0 ? (
                <p className={styles.empty}>
                  {t('아직 남긴 댓글이 없습니다.')}
                </p>
              ) : (
                <ul className={styles.commentList}>
                  {comments.items.map((c) => (
                    <li key={c.id}>
                      <Link
                        href={contentPath(
                          c.contentCategory as ContentCategory,
                          c.contentId,
                        )}
                        className={styles.commentRow}
                      >
                        <span className={styles.commentTitle}>
                          {pickText(
                            c.contentTitleEn ?? null,
                            c.contentTitleKo,
                            t.lang,
                          )}
                        </span>
                        <span className={styles.commentBody}>{c.body}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className={styles.card} aria-labelledby="explore">
              <h2 id="explore" className={styles.cardTitle}>
                {t('여행지 둘러보기')}
              </h2>
              <p className={styles.sub}>
                {t('언제든 떠날 수 있는 전국의 여행지를 찾아보세요.')}
              </p>
              <div className={styles.cardFoot}>
                <Link href="/places" className={styles.outlineButton}>
                  {t('여행지 보기')}
                </Link>
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
