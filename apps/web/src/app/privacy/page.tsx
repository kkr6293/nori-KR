import type { Metadata } from 'next';
import { STAMP_LOCATION_CHECK } from '@/features/stamps/config';
import * as styles from './page.css';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Nori handles your information when you sign in.',
};

// 1차 MVP용 초안(영문). 문의 연락처·운영 주체는 배포 때 팀이 정해 채운다.
export default function PrivacyPage() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Privacy Policy</h1>
      <p className={styles.updated}>Last updated: December 23, 2026</p>

      <p>
        Nori is a guide to festivals, events and places in Korea. You can browse
        everything without an account. You only need to sign in with Google if
        you want to write comments.
      </p>

      <h2 className={styles.heading}>What we collect</h2>
      <p>When you sign in with Google, we store only:</p>
      <ul className={styles.list}>
        <li>your Google account ID,</li>
        <li>your email address,</li>
        <li>your display name, and</li>
        <li>the URL of your profile photo.</li>
      </ul>
      <p>
        We never see your Google password. We do not collect any other personal
        information, and visitors who do not sign in are not identified.
      </p>

      <h2 className={styles.heading}>Visit stamps</h2>
      <p>
        {STAMP_LOCATION_CHECK &&
          'If you press the stamp button on a place, your browser asks for your current location. We use it once to check that you are within 500 m of the place. We do not store or log your coordinates. '}
        If you collect a stamp, we keep only which place it is for and when you
        got it. Stamps are deleted together with your account.
      </p>

      <h2 className={styles.heading}>What other people can see</h2>
      <p>
        Your display name is shown next to the comments you write. Your email
        address is never shown to other people.
      </p>

      <h2 className={styles.heading}>How we use it</h2>
      <ul className={styles.list}>
        <li>To keep you signed in and tell who wrote which comment.</li>
        <li>To let you edit or delete your own comments.</li>
      </ul>
      <p>We do not sell your information or use it for advertising.</p>

      <h2 className={styles.heading}>Cookies</h2>
      <p>
        After you sign in we keep a sign-in cookie in your browser. It is not
        readable by scripts on the page. It lasts 30 days and is renewed each
        time you use the site. Signing out removes it.
      </p>

      <h2 className={styles.heading}>Deleting your data</h2>
      <p>
        Deleting your account from the site is not available yet, and we will
        add it. When you delete your account, your account, your personal
        information and all of your comments will be deleted.
      </p>

      <h2 className={styles.heading}>Travel and event information</h2>
      <p>
        Information about festivals, events and places comes from the Korea
        Tourism Organization (TourAPI). It is shown for reference and may change
        or be out of date.
      </p>

      <h2 className={styles.heading}>Changes to this policy</h2>
      <p>
        If we change how we handle your information, we will update this page
        and the date above.
      </p>
    </main>
  );
}
