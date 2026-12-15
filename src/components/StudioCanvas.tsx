import React, { useEffect, useRef } from 'react';
import type { StudioKind } from '../data/courseData';
import {
  JOIN_PRODUCTS,
  computeIndexCosts,
  project3D,
  type JoinRow,
  type TxEvent,
} from '../utils/simulations';

export type StudioCanvasData =
  | { kind: 'join'; rows: JoinRow[] }
  | { kind: 'closure'; known: string[] }
  | { kind: 'transaction'; events: TxEvent[]; cursor: number }
  | {
      kind: 'index';
      rows: number;
      selectivity: number;
      fetchMultiplier: number;
    };

interface StudioCanvasProps {
  kind: StudioKind;
  threeD: boolean;
  azimuth: number;
  tilt: number;
  data: StudioCanvasData;
  onRotate: (nextAzimuth: number, nextTilt: number) => void;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
}

export const StudioCanvas: React.FC<StudioCanvasProps> = ({
  kind,
  threeD,
  azimuth,
  tilt,
  data,
  onRotate,
  canvasRef,
}) => {
  const dragRef = useRef<[number, number] | null>(null);

  const drawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const W = rect.width;
    const H = rect.height;
    if (!W || !H) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#f7fbfc';
    ctx.fillRect(0, 0, W, H);

    const line = (
      a: [number, number],
      b: [number, number],
      color = '#9cb8c0',
      width = 1
    ) => {
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.stroke();
    };

    const text = (
      t: string | number,
      x: number,
      y: number,
      color = '#345668',
      size = 12,
      align: CanvasTextAlign = 'center'
    ) => {
      ctx.fillStyle = color;
      ctx.font = `${size}px "Plus Jakarta Sans", system-ui, sans-serif`;
      ctx.textAlign = align;
      ctx.fillText(String(t), x, y);
    };

    const dot = (p: [number, number], r: number, color: string) => {
      ctx.beginPath();
      ctx.arc(p[0], p[1], r, 0, 2 * Math.PI);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
    };

    const proj = (x: number, y: number, z: number) =>
      project3D(x, y, z, azimuth, tilt, W, H, kind);

    const bar = (x: number, y: number, z: number, color: string) => {
      const a = proj(x, y, 0);
      const b = proj(x, y, z);
      line(a, b, color, 10);
      dot(b, 4, color);
    };

    if (data.kind === 'join') {
      const r = data.rows;
      if (!threeD) {
        const max = 30;
        const space = (W - 75) / Math.max(1, r.length);
        line([45, H - 38], [W - 20, H - 38]);
        r.forEach((o, i) => {
          const x = 48 + i * space;
          const bh = o.qty === null ? 0 : ((H - 82) * o.qty) / max;
          ctx.fillStyle = o.warehouse === 'South' ? '#e3a241' : '#138c85';
          ctx.fillRect(x, H - 38 - bh, Math.max(4, space - 9), bh);
          text(
            o.qty === null ? 'NULL' : o.qty,
            x + space / 2 - 4,
            H - 44 - bh,
            '#365769',
            11
          );
          text(o.name.slice(0, 8), x + space / 2 - 4, H - 17, '#365769', 10);
        });
        text('Quantity', 20, 20, '#365769', 11, 'left');
        text('North: teal · South: amber', W - 20, 20, '#567080', 11, 'right');
      } else {
        for (let i = 0; i < JOIN_PRODUCTS.length; i++) {
          for (let j = 0; j < 2; j++) {
            const wh = j === 0 ? 'North' : 'South';
            const row = r.find(
              (x) => x.name === JOIN_PRODUCTS[i][0] && x.warehouse === wh
            );
            const x = -2.5 + i * 1.2;
            const y = -0.9 + j * 1.8;
            if (row && row.qty !== null) {
              bar(x, y, row.qty / 10, j ? '#e3a241' : '#138c85');
              const top = proj(x, y, row.qty / 10);
              text(row.qty, top[0], top[1] - 9, '#365769', 11);
            }
            if (j === 0) {
              const p = proj(x, y, 0);
              text(
                JOIN_PRODUCTS[i][0].slice(0, 5),
                p[0],
                p[1] + 17,
                '#365769',
                10
              );
            }
          }
        }
        text('North: teal · South: amber', W / 2, H - 12);
        text('Height = quantity; NULL is not a bar', W / 2, 18);
      }
    } else if (data.kind === 'closure') {
      const knownSet = new Set(data.known);
      const nodes: [string, number, number][] = [
        ['P', -2.4, -0.8],
        ['W', -2.4, 1],
        ['N', -0.5, -1.4],
        ['C', -0.5, -0.15],
        ['K', 1.3, -0.15],
        ['Q', 1.4, 1.2],
      ];
      const pts: [number, number][] = nodes.map(([, x, y], idx) => {
        const id = nodes[idx][0];
        return threeD
          ? proj(x, y, knownSet.has(id) ? 1.2 : 0)
          : [W / 2 + x * W * 0.15, H / 2 + y * H * 0.23];
      });
      for (const [a, b] of [
        [0, 2],
        [0, 3],
        [3, 4],
        [0, 5],
        [1, 5],
      ]) {
        line(pts[a], pts[b], '#adc2c7', 2);
      }
      nodes.forEach(([id], i) => {
        dot(pts[i], 18, knownSet.has(id) ? '#0d8a7d' : '#96abb2');
        text(id, pts[i][0], pts[i][1] + 5, '#ffffff', 14);
      });
      text('P and W jointly imply Q', W / 2, H - 13, '#486875', 12);
      if (threeD) {
        text('Height = included in current closure', W / 2, 18);
      }
    } else if (data.kind === 'transaction') {
      const shown = data.events.slice(0, data.cursor + 1);
      if (!threeD) {
        const L = 50;
        const R = W - 20;
        const T = 25;
        const B = H - 42;
        line([L, B], [R, B]);
        line([L, T], [L, B]);
        shown.forEach((v, i) => {
          const x = L + (i * (R - L)) / 4;
          const y = B - ((B - T) * v.s) / 80;
          if (i > 0) {
            const prev = shown[i - 1];
            line(
              [
                L + ((i - 1) * (R - L)) / 4,
                B - ((B - T) * prev.s) / 80,
              ],
              [x, y],
              '#15877c',
              3
            );
          }
          dot([x, y], 6, '#15877c');
          text(v.s, x, y - 11);
        });
        text('Event →', W / 2, H - 13);
        text('Stock', 20, 18);
      } else {
        shown.forEach((v, i) => {
          const p = proj(-2.5 + i * 1.3, 0, 0);
          bar(-2.5 + i * 1.3, 0, v.s / 20, '#168b7f');
          text(`E${i}`, p[0], p[1] + 18);
        });
        text('Height = stored stock after event', W / 2, 18);
      }
    } else if (data.kind === 'index') {
      const c = computeIndexCosts(
        data.rows,
        data.selectivity,
        data.fetchMultiplier
      );
      if (!threeD) {
        const max = Math.max(c.scan, c.index);
        const base = H - 48;
        const barw = Math.min(100, (W - 120) / 3);
        const series: [string, number, string][] = [
          ['Scan', c.scan, '#277fa5'],
          ['Index', c.index, '#149080'],
        ];
        series.forEach(([label, val, color], i) => {
          const h = ((H - 100) * val) / max;
          const x = W * (0.32 + i * 0.36) - barw / 2;
          ctx.fillStyle = color;
          ctx.fillRect(x, base - h, barw, h);
          text(Math.round(val).toLocaleString(), x + barw / 2, base - h - 10);
          text(label, x + barw / 2, H - 23);
        });
        line([32, base], [W - 24, base]);
      } else {
        const f = (x: number, y: number) => {
          const sel = 100 * x;
          const n = Math.pow(10, 3 + 3 * y);
          return Math.min(5, computeIndexCosts(n, sel, data.fetchMultiplier).index / n) * 0.7;
        };
        for (let i = 0; i < 20; i++) {
          for (let j = 0; j < 12; j++) {
            const x = i / 20;
            const y = j / 12;
            const X = -2.6 + 5.2 * x;
            const Y = -1.5 + 3 * y;
            line(
              proj(X, Y, f(x, y)),
              proj(X + 5.2 / 20, Y, f(x + 1 / 20, y)),
              '#8aafb9',
              0.8
            );
            line(
              proj(X, Y, f(x, y)),
              proj(X, Y + 3 / 12, f(x, y + 1 / 12)),
              '#8aafb9',
              0.8
            );
          }
        }
        const y = (Math.log10(data.rows) - 3) / 3;
        dot(
          proj(
            -2.6 + (5.2 * data.selectivity) / 100,
            -1.5 + 3 * y,
            Math.min(5, c.ratio) * 0.7
          ),
          6,
          '#e99a32'
        );
        text('Selectivity →', W * 0.22, H - 10);
        text('Rows: 1,000 to 1,000,000 →', W * 0.75, H - 10);
        text('Height = index cost / scan cost (capped at 5)', W / 2, 18);
      }
    }
  };

  useEffect(() => {
    drawCanvas();
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new ResizeObserver(() => drawCanvas());
    observer.observe(canvas);
    return () => observer.disconnect();
  });

  return (
    <canvas
      ref={canvasRef}
      data-testid="studio-canvas"
      data-studio-kind={kind}
      data-view-mode={threeD ? '3d' : '2d'}
      tabIndex={0}
      aria-label="Database simulation; in 3D drag or use arrow keys to rotate"
      style={{ touchAction: threeD ? 'none' : 'pan-y' }}
      onPointerDown={(e) => {
        if (!threeD) return;
        dragRef.current = [e.clientX, e.clientY];
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!threeD || !dragRef.current) return;
        const [lastX, lastY] = dragRef.current;
        const nextAz = azimuth + (e.clientX - lastX) * 0.01;
        const nextTilt = Math.max(
          -1.1,
          Math.min(1.1, tilt + (e.clientY - lastY) * 0.01)
        );
        dragRef.current = [e.clientX, e.clientY];
        onRotate(nextAz, nextTilt);
      }}
      onPointerUp={() => {
        dragRef.current = null;
      }}
      onPointerCancel={() => {
        dragRef.current = null;
      }}
      onKeyDown={(e) => {
        if (!threeD) return;
        let nextAz = azimuth;
        let nextTilt = tilt;
        if (e.key === 'ArrowLeft') nextAz -= 0.15;
        else if (e.key === 'ArrowRight') nextAz += 0.15;
        else if (e.key === 'ArrowUp') nextTilt = Math.min(1.1, tilt + 0.1);
        else if (e.key === 'ArrowDown') nextTilt = Math.max(-1.1, tilt - 0.1);
        else return;
        e.preventDefault();
        onRotate(nextAz, nextTilt);
      }}
      className="block w-full h-[300px] sm:h-[360px] bg-[#f7fbfc] border border-[#d4e4e6] rounded-xl"
    />
  );
};
