import { redirect } from 'next/navigation';

// 메인 페이지는 없앴다(2026-12-18). 첫 화면은 행사 목록이다.
export default function HomePage() {
  redirect('/events');
}
