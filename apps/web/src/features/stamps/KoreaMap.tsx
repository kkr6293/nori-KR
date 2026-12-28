import { REGION_OPTIONS } from '@/features/contents/format';
import { MAP_VIEW_BOX, REGION_SHAPES } from '@/lib/korea-map';
import { getT } from '@/lib/i18n/server';
import * as styles from './StampBoard.css';

// 우리나라 지도 그림. 도장을 받은 시·도는 검은색으로 칠하고 개수를 함께 적는다.
export async function KoreaMap({ counts }: { counts: Map<string, number> }) {
  const t = await getT();
  const regions = REGION_OPTIONS.flatMap(({ ko, label }) => {
    const shape = REGION_SHAPES[ko];
    return shape
      ? [{ ...shape, name: label, count: counts.get(label) ?? 0 }]
      : [];
  });
  const visited = regions.filter((r) => r.count > 0);
  const summary =
    visited.length > 0
      ? t('도장 받은 지역: {list}', {
          list: visited.map((r) => `${t(r.name)} ${r.count}`).join(', '),
        })
      : t('아직 도장을 받은 지역이 없습니다');
  const islands =
    (counts.get('경북') ?? 0) > 0 ? styles.regionOn : styles.region;

  return (
    <svg
      className={styles.map}
      viewBox={MAP_VIEW_BOX}
      aria-labelledby="korea-map-title"
    >
      <title id="korea-map-title">{summary}</title>
      <g aria-hidden>
        {regions.map((r) => (
          <path
            key={r.name}
            d={r.path}
            className={r.count > 0 ? styles.regionOn : styles.region}
          />
        ))}
        {/* 울릉도·독도(경북): 실제 위치는 더 동쪽이라 지도 안으로 당겨 그린다. */}
        <ellipse cx={256} cy={92} rx={6} ry={5} className={islands} />
        <circle cx={277} cy={99} r={2.5} className={islands} />
        <text x={266} y={112} className={styles.islandName}>
          {t('울릉도·독도')}
        </text>
        {/* 이름은 모든 지역을 그린 뒤에 얹어 옆 지역에 가려지지 않게 한다. */}
        {regions.map((r) => (
          <text
            key={r.name}
            x={r.label[0]}
            y={r.label[1]}
            className={r.count > 0 ? styles.regionNameOn : styles.regionName}
          >
            {t(r.name)}
            {r.count > 0 && (
              <tspan className={styles.count} dx={2}>
                {r.count}
              </tspan>
            )}
          </text>
        ))}
      </g>
    </svg>
  );
}
