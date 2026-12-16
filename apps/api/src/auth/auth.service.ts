import { Injectable, UnauthorizedException } from '@nestjs/common';
import { db } from '#prisma/db.js';
import { config, isProduction } from '#config';
import { exchangeGoogleCode } from './google.js';
import { shouldRenew, signToken, verifyToken } from './token.js';

export type Viewer = {
  id: number;
  role: 'user' | 'admin';
  displayName: string;
  pictureUrl: string | null;
};

type RequestLike = { headers?: Record<string, string | string[] | undefined> };

export const DEV_USER_HEADER = 'x-dev-user-id';

const headerValue = (
  req: RequestLike | undefined,
  name: string,
): string | undefined => {
  const raw = req?.headers?.[name];
  return Array.isArray(raw) ? raw[0] : raw;
};

const toViewer = (user: {
  id: number;
  role: string;
  displayName: string;
  pictureUrl: string | null;
}): Viewer => ({
  id: user.id,
  role: user.role === 'admin' ? 'admin' : 'user',
  displayName: user.displayName,
  pictureUrl: user.pictureUrl,
});

// 요청을 보낸 회원을 찾는다.
//
// 1) `Authorization: Bearer <토큰>`: Google 로그인으로 발급한 토큰. 서명·만료를 확인한 뒤
//    회원이 아직 있는지 DB에서 다시 확인한다(탈퇴한 회원의 토큰은 바로 무효).
// 2) 개발 전용: 개발 환경에서만 `x-dev-user-id` 헤더로 회원을 지정할 수 있다(운영에서는 무시).
@Injectable()
export class AuthService {
  async resolveViewer(req: RequestLike | undefined): Promise<Viewer | null> {
    const bearer = headerValue(req, 'authorization');
    if (bearer?.startsWith('Bearer ')) {
      return (
        (await this.viewerFromToken(bearer.slice(7).trim()))?.viewer ?? null
      );
    }

    if (isProduction) return null;
    const value = headerValue(req, DEV_USER_HEADER);
    if (!value || !/^\d{1,9}$/.test(value)) return null;
    const user = await db.orm.public.User.first({ id: Number(value) });
    return user ? toViewer(user) : null;
  }

  async requireViewer(req: RequestLike | undefined): Promise<Viewer> {
    const viewer = await this.resolveViewer(req);
    if (!viewer) throw new UnauthorizedException('로그인이 필요합니다.');
    return viewer;
  }

  // 요청의 토큰이 유효하면 회원과, 갱신할 때가 됐으면 새 토큰을 함께 돌려준다.
  async resolveSession(
    req: RequestLike | undefined,
  ): Promise<{ viewer: Viewer; renewedToken: string | null } | null> {
    const bearer = headerValue(req, 'authorization');
    if (!bearer?.startsWith('Bearer ')) return null;
    const found = await this.viewerFromToken(bearer.slice(7).trim());
    return found
      ? { viewer: found.viewer, renewedToken: found.renewedToken }
      : null;
  }

  // 인가 코드를 Google에서 확인하고, 회원을 만들거나 갱신한 뒤 토큰을 발급한다.
  async loginWithGoogle(
    code: string,
    redirectUri: string,
  ): Promise<{ token: string; viewer: Viewer }> {
    const secret = config.AUTH_TOKEN_SECRET;
    const { GOOGLE_CLIENT_ID: clientId, GOOGLE_CLIENT_SECRET: clientSecret } =
      config;
    if (!secret || !clientId || !clientSecret) {
      throw new UnauthorizedException('Google 로그인이 설정되지 않았습니다.');
    }

    const profile = await exchangeGoogleCode(code, redirectUri, {
      clientId,
      clientSecret,
    });

    // 저장하는 정보는 Google ID, 이메일, 표시 이름, 프로필 사진 URL뿐이다.
    const existing = await db.orm.public.User.first({
      googleId: profile.googleId,
    });
    const user = existing
      ? await db.orm.public.User.where({ id: existing.id }).update({
          email: profile.email,
          displayName: profile.displayName,
          pictureUrl: profile.pictureUrl,
        })
      : await db.orm.public.User.create({
          googleId: profile.googleId,
          email: profile.email,
          displayName: profile.displayName,
          pictureUrl: profile.pictureUrl,
        });

    // 갱신 직전에 탈퇴한 경우 등으로 회원을 찾지 못하면 로그인을 거절한다.
    if (!user) throw new UnauthorizedException('Google 로그인에 실패했습니다.');
    return { token: signToken(user.id, secret), viewer: toViewer(user) };
  }

  // 탈퇴: 회원 정보와 본인 댓글을 삭제한다(댓글은 외래키 cascade).
  async deleteAccount(viewer: Viewer): Promise<boolean> {
    await db.orm.public.User.where({ id: viewer.id }).delete();
    return true;
  }

  private async viewerFromToken(
    token: string,
  ): Promise<{ viewer: Viewer; renewedToken: string | null } | null> {
    const secret = config.AUTH_TOKEN_SECRET;
    if (!secret || !token) return null;
    const payload = verifyToken(token, secret);
    if (!payload) return null;
    const user = await db.orm.public.User.first({ id: payload.sub });
    if (!user) return null;
    return {
      viewer: toViewer(user),
      renewedToken: shouldRenew(payload) ? signToken(user.id, secret) : null,
    };
  }
}
