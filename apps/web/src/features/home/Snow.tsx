'use client';

import { useEffect, useRef } from 'react';
import * as styles from './Snow.css';

const WINTER_MONTHS = [12, 1, 2];

type Flake = { x: number; y: number; r: number; speed: number; phase: number };

const kstMonth = () =>
  Number(
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Seoul',
      month: 'numeric',
    }).format(new Date()),
  );

// 메인 페이지 전체에 내리는 눈. 겨울(KST 12~2월)에만, "동작 줄이기"를 켜지 않은 경우에만 그린다.
// 화면에 고정된 캔버스라 스크롤해도 계속 보이고, 탭이 가려지면 브라우저가 멈춘다.
export function Snow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    if (!WINTER_MONTHS.includes(kstMonth())) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let last = 0;

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      // 화면 넓이에 맞춰 개수를 정한다(작은 화면은 적게).
      const count = Math.min(Math.round((width * height) / 7000), 180);
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1 + Math.random() * 2.5,
        speed: 0.4 + Math.random() * 0.8,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const draw = (time: number) => {
      // 60fps 기준의 배수로 움직여, 화면 주사율이 달라도 속도가 같게 한다.
      const step = last ? Math.min((time - last) / 16.7, 3) : 1;
      last = time;
      context.clearRect(0, 0, width, height);
      context.fillStyle = 'rgba(255, 255, 255, 0.85)';
      // 흰 배경에서도 보이도록 옅은 회청색 테두리를 두른다.
      context.strokeStyle = 'rgba(120, 140, 170, 0.45)';
      context.lineWidth = 1;
      context.beginPath();
      for (const f of flakes) {
        f.y += f.speed * step;
        f.x += Math.sin(time / 1500 + f.phase) * 0.3 * step;
        if (f.y > height + f.r) {
          f.y = -f.r;
          f.x = Math.random() * width;
        }
        context.moveTo(f.x + f.r, f.y);
        context.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      }
      context.stroke();
      context.fill();
      frame = requestAnimationFrame(draw);
    };

    resize();
    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
    };
  }, []);

  return <canvas ref={ref} className={styles.snow} aria-hidden />;
}
