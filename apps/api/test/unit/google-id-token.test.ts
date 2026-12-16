import { describe, expect, it } from 'vitest';
import { parseGoogleIdToken } from '../../src/auth/google.js';

const CLIENT = 'client-id.apps.googleusercontent.com';
const NOW = 1_800_000_000;

const idToken = (claims: Record<string, unknown>) =>
  `h.${Buffer.from(JSON.stringify(claims)).toString('base64url')}.s`;

const valid = {
  sub: '1234567890',
  email: 'a@example.com',
  email_verified: true,
  name: 'Alex Kim',
  picture: 'https://lh3.googleusercontent.com/a/photo',
  aud: CLIENT,
  iss: 'https://accounts.google.com',
  exp: NOW + 3600,
};

describe('Google id_token 해석', () => {
  it('정상 토큰에서 저장할 정보 4가지만 꺼낸다', () => {
    expect(parseGoogleIdToken(idToken(valid), CLIENT, NOW)).toEqual({
      googleId: '1234567890',
      email: 'a@example.com',
      displayName: 'Alex Kim',
      pictureUrl: 'https://lh3.googleusercontent.com/a/photo',
    });
  });

  it('이름이 없으면 이메일 앞부분을, 사진이 https가 아니면 null을 쓴다', () => {
    const profile = parseGoogleIdToken(
      idToken({ ...valid, name: '  ', picture: 'http://x/y.png' }),
      CLIENT,
      NOW,
    );
    expect(profile.displayName).toBe('a');
    expect(profile.pictureUrl).toBeNull();
  });

  it.each([
    ['다른 클라이언트용 토큰', { aud: 'other' }],
    ['발급자가 Google이 아님', { iss: 'https://evil.example' }],
    ['만료됨', { exp: NOW - 1 }],
    ['이메일 미확인', { email_verified: false }],
    ['sub 없음', { sub: undefined }],
    ['이메일 없음', { email: undefined }],
  ])('거절: %s', (_label, patch) => {
    expect(() =>
      parseGoogleIdToken(idToken({ ...valid, ...patch }), CLIENT, NOW),
    ).toThrow();
  });

  it('형식이 깨진 토큰은 거절한다', () => {
    expect(() => parseGoogleIdToken('nope', CLIENT, NOW)).toThrow();
    expect(() => parseGoogleIdToken('a.%%%.c', CLIENT, NOW)).toThrow();
  });
});
