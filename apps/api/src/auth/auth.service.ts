import { Injectable, UnauthorizedException } from '@nestjs/common';
import { db } from '#prisma/db.js';
import { isProduction } from '#config';

export type Viewer = {
  id: number;
  role: 'user' | 'admin';
  displayName: string;
  pictureUrl: string | null;
};

type RequestLike = { headers?: Record<string, string | string[] | undefined> };

export const DEV_USER_HEADER = 'x-dev-user-id';

// 요청을 보낸 회원을 찾는다.
//
// 임시 구현: Google 로그인이 아직 없어서, 개발 환경에서만 `x-dev-user-id` 헤더로 회원을 지정한다.
// 운영(NODE_ENV=production)에서는 항상 비로그인으로 취급한다.
// 로그인·세션을 만들면 이 파일의 resolveViewer만 세션 기반으로 교체한다.
@Injectable()
export class AuthService {
  async resolveViewer(req: RequestLike | undefined): Promise<Viewer | null> {
    if (isProduction) return null;

    const raw = req?.headers?.[DEV_USER_HEADER];
    const value = Array.isArray(raw) ? raw[0] : raw;
    if (!value || !/^\d{1,9}$/.test(value)) return null;

    const user = await db.orm.public.User.first({ id: Number(value) });
    if (!user) return null;
    return {
      id: user.id,
      role: user.role === 'admin' ? 'admin' : 'user',
      displayName: user.displayName,
      pictureUrl: user.pictureUrl,
    };
  }

  async requireViewer(req: RequestLike | undefined): Promise<Viewer> {
    const viewer = await this.resolveViewer(req);
    if (!viewer) throw new UnauthorizedException('로그인이 필요합니다.');
    return viewer;
  }
}
