'use client';

import Link from 'next/link';
import { useState } from 'react';
import { REGION_OPTIONS } from '@/features/contents/format';
import { MAP_VIEW_BOX, REGION_SHAPES } from '@/lib/korea-map';
import { useT } from '@/lib/i18n/client';
import * as styles from './RecommendedRegions.css';

const REGIONS = REGION_OPTIONS.flatMap((region) => {
  const shape = REGION_SHAPES[region.ko];
  return shape
    ? [{ ...region, path: shape.path, namePosition: shape.label }]
    : [];
});

export type FestivalSpot = {
  id: number;
  title: string;
  regionKo: string;
  // 지도 그림의 좌표
  x: number;
  y: number;
};

type Box = { x: number; y: number; w: number; h: number };

// 큰 그림이 놓이는 칸의 가로÷세로(RecommendedRegions.css.ts의 regionLarge와 같은 값).
const STAGE_RATIO = 80 / 60;

// 지역 모양이 가운데에 꽉 차는 범위. 칸과 비율을 맞춰 두면 점의 위치를 %로 줄 수 있다.
function fitBox(path: string): Box {
  const n = (path.match(/[\d.]+/g) ?? []).map(Number);
  const xs = n.filter((_, i) => i % 2 === 0);
  const ys = n.filter((_, i) => i % 2 === 1);
  const [left, top] = [Math.min(...xs), Math.min(...ys)];
  const [width, height] = [Math.max(...xs) - left, Math.max(...ys) - top];
  const h = Math.max(height, width / STAGE_RATIO) * 1.08;
  const w = h * STAGE_RATIO;
  return { x: left + width / 2 - w / 2, y: top + height / 2 - h / 2, w, h };
}

// 가까이 붙은 핀이 서로 가리지 않게 조금씩 밀어 떨어뜨린다.
function spread(spots: FestivalSpot[], gap: number): FestivalSpot[] {
  const placed = spots.map((s) => ({ ...s }));
  for (let round = 0; round < 30; round++) {
    placed.forEach((a, i) => {
      placed.slice(i + 1).forEach((b, j) => {
        const distance = Math.hypot(b.x - a.x, b.y - a.y);
        if (distance >= gap) return;
        // 완전히 같은 자리면 순서에 따라 다른 방향으로 민다.
        const angle =
          distance > 0.001 ? Math.atan2(b.y - a.y, b.x - a.x) : i + j * 2.4;
        const push = (gap - distance) / 2;
        a.x -= Math.cos(angle) * push;
        a.y -= Math.sin(angle) * push;
        b.x += Math.cos(angle) * push;
        b.y += Math.sin(angle) * push;
      });
    });
  }
  return placed;
}

// 지역 버튼(또는 지도 위의 지역)을 누르면 그 지역 그림만 크게 보여 준다. 다시 누르면 전체 지도로 돌아간다.
// festivals는 진행 중인 축제의 위치이고, 아직 못 받았으면 null이다.
export function RegionExplorer({
  festivals,
}: {
  festivals: FestivalSpot[] | null;
}) {
  const t = useT();
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const selected = REGIONS.find((r) => r.key === selectedKey);

  return (
    <div className={styles.body}>
      <div className={styles.mapBox}>
        {selected ? (
          <>
            <RegionStage
              key={selected.key}
              path={selected.path}
              festivals={
                festivals?.filter((f) => f.regionKo === selected.ko) ?? null
              }
            />
            <button
              type="button"
              className={styles.back}
              onClick={() => setSelectedKey(null)}
            >
              {t('← 전체 지도')}
            </button>
            <div className={styles.caption}>
              <strong className={styles.captionName} aria-live="polite">
                {t(selected.label)}
              </strong>
              <Link
                href={`/events?region=${encodeURIComponent(selected.key)}`}
                className={styles.captionLink}
              >
                {t('축제 보기 →')}
              </Link>
              <Link
                href={`/places?region=${encodeURIComponent(selected.key)}`}
                className={styles.captionLink}
              >
                {t('여행지 보기 →')}
              </Link>
            </div>
          </>
        ) : (
          // 키보드·스크린리더는 옆의 버튼을 쓰므로 지도 그림은 장식으로 둔다.
          <svg className={styles.map} viewBox={MAP_VIEW_BOX} aria-hidden>
            {REGIONS.map((r) => (
              <path
                key={r.key}
                d={r.path}
                className={styles.shape}
                onClick={() => setSelectedKey(r.key)}
              />
            ))}
            {/* 울릉도·독도: 실제 위치는 더 동쪽이라 지도 안으로 당겨 그린다. */}
            <ellipse cx={256} cy={92} rx={6} ry={5} className={styles.island} />
            <circle cx={277} cy={99} r={2.5} className={styles.island} />
            <text x={266} y={112} className={styles.islandName}>
              {t('울릉도·독도')}
            </text>
            {REGIONS.map((r) => (
              <text
                key={r.key}
                x={r.namePosition[0]}
                y={r.namePosition[1]}
                className={styles.shapeName}
              >
                {t(r.label)}
              </text>
            ))}
          </svg>
        )}
      </div>
      <ul className={styles.buttons}>
        {REGIONS.map((r) => (
          <li key={r.key}>
            <button
              type="button"
              className={styles.regionButton}
              aria-pressed={r.key === selectedKey}
              onClick={() =>
                setSelectedKey(r.key === selectedKey ? null : r.key)
              }
            >
              {t(r.label)}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// 크게 본 지역과 그 위의 축제 핀. 핀을 누르거나 가리키면 아래에 축제 이름(상세 링크)이 나온다.
function RegionStage({
  path,
  festivals,
}: {
  path: string;
  festivals: FestivalSpot[] | null;
}) {
  const t = useT();
  const [activeId, setActiveId] = useState<number | null>(null);
  const box = fitBox(path);
  const spots = spread(festivals ?? [], box.w * 0.055);
  const active = spots.find((s) => s.id === activeId);

  return (
    <>
      <div className={styles.regionLarge}>
        <svg
          className={styles.regionSvg}
          viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`}
          aria-hidden
        >
          <path d={path} className={styles.shapeSelected} />
        </svg>
        {spots.map((s) => (
          <button
            key={s.id}
            type="button"
            className={styles.pin}
            style={{
              left: `${((s.x - box.x) / box.w) * 100}%`,
              top: `${((s.y - box.y) / box.h) * 100}%`,
            }}
            aria-label={s.title}
            aria-pressed={s.id === activeId}
            onMouseEnter={() => setActiveId(s.id)}
            onFocus={() => setActiveId(s.id)}
            onClick={() => setActiveId(s.id)}
          >
            {/* 위치 핀: 아래 끝이 축제 위치이고 가운데 구멍은 비어 있다. */}
            <svg viewBox="0 0 14 23" width={14} height={23} aria-hidden>
              <path
                fill="currentColor"
                fillRule="evenodd"
                d="M7 0C3.1 0 0 3.2 0 7.3C0 12.3 4.9 16 7 23C9.1 16 14 12.3 14 7.3C14 3.2 10.9 0 7 0ZM7 4.6a2.6 2.6 0 1 1 0 5.2a2.6 2.6 0 0 1 0-5.2Z"
              />
            </svg>
          </button>
        ))}
      </div>
      {festivals && (
        <p className={styles.festivalLine}>
          {active ? (
            <Link href={`/events/${active.id}`} className={styles.festivalLink}>
              {active.title} →
            </Link>
          ) : festivals.length > 0 ? (
            t('진행 중인 축제 {n}개 · 핀을 눌러 보세요', {
              n: festivals.length,
            })
          ) : (
            t('지금 진행 중인 축제가 없습니다.')
          )}
        </p>
      )}
    </>
  );
}
