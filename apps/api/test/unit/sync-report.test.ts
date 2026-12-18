import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  notify,
  toLogLine,
  toMessage,
  type SyncOutcome,
} from '../../src/tourapi/sync-report.js';

const summary = {
  created: 3,
  updated: 2,
  unchanged: 100,
  skipped: 0,
  hidden: 1,
  detailsFetched: 600,
  detailsPending: 14_000,
  calls: 620,
  remainingCalls: 380,
};
const success: SyncOutcome = { status: 'success', seconds: 90, summary };
const failed: SyncOutcome = {
  status: 'failed',
  seconds: 5,
  error: 'TourAPI 오류',
};
const skipped: SyncOutcome = {
  status: 'skipped',
  seconds: 0,
  reason: '이미 실행 중',
};

afterEach(() => vi.restoreAllMocks());

describe('toLogLine', () => {
  it('JSON 한 줄이고 이벤트 이름과 결과를 담는다', () => {
    const line = toLogLine(failed, new Date('2026-12-18T19:00:00Z'));
    expect(line).not.toContain('\n');
    expect(JSON.parse(line)).toMatchObject({
      event: 'tourapi-sync',
      at: '2026-12-18T19:00:00.000Z',
      status: 'failed',
      error: 'TourAPI 오류',
    });
  });
});

describe('toMessage', () => {
  it('실패 문구에 원인이 들어간다', () => {
    expect(toMessage(failed)).toContain('수집 실패');
    expect(toMessage(failed)).toContain('TourAPI 오류');
  });
  it('성공 문구에 남은 설명 수와 남은 호출 수가 들어간다', () => {
    const text = toMessage(success);
    expect(text).toContain('600건');
    expect(text).toContain('남은 14000건');
    expect(text).toContain('380회');
  });
  it('건너뜀 문구에 이유가 들어간다', () => {
    expect(toMessage(skipped)).toContain('이미 실행 중');
  });
});

describe('notify', () => {
  const fetchMock = () =>
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('ok'));

  it('주소가 없으면 아무것도 보내지 않는다', async () => {
    const spy = fetchMock();
    await notify(undefined, failed, { notifySuccess: false });
    expect(spy).not.toHaveBeenCalled();
  });
  it('실패는 항상 보낸다', async () => {
    const spy = fetchMock();
    await notify('https://example.com/hook', failed, { notifySuccess: false });
    expect(spy).toHaveBeenCalledOnce();
    const body = JSON.parse(String(spy.mock.calls[0]?.[1]?.body));
    expect(body.text).toContain('수집 실패');
    expect(body.content).toBe(body.text);
  });
  it('성공은 켰을 때만 보낸다', async () => {
    const spy = fetchMock();
    await notify('https://example.com/hook', success, { notifySuccess: false });
    expect(spy).not.toHaveBeenCalled();
    await notify('https://example.com/hook', success, { notifySuccess: true });
    expect(spy).toHaveBeenCalledOnce();
  });
  it('건너뜀은 보내지 않는다', async () => {
    const spy = fetchMock();
    await notify('https://example.com/hook', skipped, { notifySuccess: true });
    expect(spy).not.toHaveBeenCalled();
  });
  it('전송이 실패해도 예외를 던지지 않는다', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('network'));
    vi.spyOn(console, 'error').mockImplementation(() => {});
    await expect(
      notify('https://example.com/hook', failed, { notifySuccess: false }),
    ).resolves.toBeUndefined();
  });
});
