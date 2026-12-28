import type { Metadata } from 'next';
import { GUIDE_TOPICS } from '@/features/guide/topics';
import { getT } from '@/lib/i18n/server';
import * as styles from './page.css';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return {
    title: t('여행 가이드'),
    description: t(
      '긴급 연락처, 교통, 식당 이용, 예절 등 한국 여행 기본 정보.',
    ),
    alternates: { canonical: '/guide' },
  };
}

export default async function GuidePage() {
  const t = await getT();
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>{t('여행 가이드')}</h1>
      <p className={styles.intro}>
        {t(
          '한국이 처음이라면 알아 두면 좋은 것들을 모았습니다. 2026년 12월 기준이며 달라질 수 있습니다.',
        )}
      </p>

      <nav className={styles.toc} aria-label={t('가이드 항목')}>
        {GUIDE_TOPICS.map((topic) => (
          <a key={topic.id} href={`#${topic.id}`} className={styles.chip}>
            {t(topic.title)}
          </a>
        ))}
      </nav>

      {/* 답은 처음부터 펼쳐 두고(메인·도우미에서 항목으로 바로 올 수 있게) 누르면 접는다. */}
      {GUIDE_TOPICS.map((topic) => (
        <section key={topic.id} id={topic.id} className={styles.section}>
          <h2 className={styles.heading}>{t(topic.title)}</h2>
          {topic.items.map((item) => (
            <details key={item.term} className={styles.item} open>
              <summary className={styles.summary}>
                <h3 className={styles.question}>{t(item.question)}</h3>
                <span className={styles.chevron} aria-hidden />
              </summary>
              <p className={styles.answer}>{t(item.text)}</p>
            </details>
          ))}
        </section>
      ))}
    </main>
  );
}
