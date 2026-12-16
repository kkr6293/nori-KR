import { describe, expect, it } from 'vitest';
import {
  RENEW_AFTER_SECONDS,
  TOKEN_LIFETIME_SECONDS,
  shouldRenew,
  signToken,
  verifyToken,
} from '../../src/auth/token.js';

const SECRET = 'a'.repeat(40);
const NOW = 1_800_000_000;

describe('로그인 토큰', () => {
  it('발급한 토큰은 검증되고 30일 뒤 만료된다', () => {
    const token = signToken(7, SECRET, NOW);
    const payload = verifyToken(token, SECRET, NOW + 10);
    expect(payload).toEqual({
      sub: 7,
      iat: NOW,
      exp: NOW + TOKEN_LIFETIME_SECONDS,
    });
  });

  it('만료 시각이 지나면 거절한다', () => {
    const token = signToken(7, SECRET, NOW);
    expect(
      verifyToken(token, SECRET, NOW + TOKEN_LIFETIME_SECONDS - 1),
    ).not.toBeNull();
    expect(verifyToken(token, SECRET, NOW + TOKEN_LIFETIME_SECONDS)).toBeNull();
  });

  it('다른 비밀값으로 서명된 토큰은 거절한다', () => {
    const token = signToken(7, 'b'.repeat(40), NOW);
    expect(verifyToken(token, SECRET, NOW)).toBeNull();
  });

  it('내용을 바꾸면 거절한다', () => {
    const [h, , s] = signToken(7, SECRET, NOW).split('.');
    const forged = Buffer.from(
      JSON.stringify({ sub: 1, iat: NOW, exp: NOW + 999_999 }),
    ).toString('base64url');
    expect(verifyToken(`${h}.${forged}.${s}`, SECRET, NOW)).toBeNull();
  });

  it('서명이 없거나(alg none) 형식이 틀리면 거절한다', () => {
    const none = Buffer.from(
      JSON.stringify({ alg: 'none', typ: 'JWT' }),
    ).toString('base64url');
    const body = Buffer.from(
      JSON.stringify({ sub: 1, iat: NOW, exp: NOW + 100 }),
    ).toString('base64url');
    expect(verifyToken(`${none}.${body}.`, SECRET, NOW)).toBeNull();
    expect(verifyToken('abc', SECRET, NOW)).toBeNull();
    expect(verifyToken('', SECRET, NOW)).toBeNull();
    expect(verifyToken('a.b.c.d', SECRET, NOW)).toBeNull();
  });

  it('하루가 지나면 갱신 대상이다', () => {
    const payload = verifyToken(signToken(7, SECRET, NOW), SECRET, NOW)!;
    expect(shouldRenew(payload, NOW + RENEW_AFTER_SECONDS - 1)).toBe(false);
    expect(shouldRenew(payload, NOW + RENEW_AFTER_SECONDS)).toBe(true);
  });
});
