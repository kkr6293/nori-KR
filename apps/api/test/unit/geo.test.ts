import { describe, expect, it } from 'vitest';
import { boundingBox, distanceKm } from '../../src/contents/geo.js';

const cityHall = { latitude: 37.5663, longitude: 126.9779 };

describe('distanceKm', () => {
  it('같은 좌표는 0', () => {
    expect(distanceKm(cityHall, cityHall)).toBe(0);
  });

  it('서울시청에서 부산시청까지는 약 325km', () => {
    const busan = { latitude: 35.1798, longitude: 129.075 };
    expect(distanceKm(cityHall, busan)).toBeGreaterThan(315);
    expect(distanceKm(cityHall, busan)).toBeLessThan(335);
  });
});

describe('boundingBox', () => {
  it('반경의 동서남북 끝이 범위 안에 있다', () => {
    const box = boundingBox(cityHall, 10);
    const north = { ...cityHall, latitude: box.maxLat };
    const east = { ...cityHall, longitude: box.maxLng };
    expect(distanceKm(cityHall, north)).toBeCloseTo(10, 0);
    expect(distanceKm(cityHall, east)).toBeCloseTo(10, 0);
  });
});
