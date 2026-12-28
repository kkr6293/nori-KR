import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// 로그인·인증 주소는 검색에 올리지 않는다.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/login', '/auth/', '/mypage'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
