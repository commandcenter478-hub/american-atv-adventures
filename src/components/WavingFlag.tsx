import { useEffect, useRef } from "react";

const FLAG_W = 760;
const FLAG_H = 400;
const COLS = 42;
const ROWS = 24;
const POLE_W = 18;

type Point = { x: number; y: number; z: number; light: number };

function drawStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number) {
  ctx.beginPath();
  for (let i = 0; i < 5; i += 1) {
    const outer = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    const inner = outer + Math.PI / 5;
    const ox = cx + Math.cos(outer) * radius;
    const oy = cy + Math.sin(outer) * radius;
    const ix = cx + Math.cos(inner) * radius * 0.382;
    const iy = cy + Math.sin(inner) * radius * 0.382;
    if (i === 0) ctx.moveTo(ox, oy);
    else ctx.lineTo(ox, oy);
    ctx.lineTo(ix, iy);
  }
  ctx.closePath();
  ctx.fill();
}

function paintFlagTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = FLAG_W;
  canvas.height = FLAG_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const stripeH = FLAG_H / 13;
  for (let i = 0; i < 13; i += 1) {
    ctx.fillStyle = i % 2 === 0 ? "#B22234" : "#F4F1EA";
    ctx.fillRect(0, i * stripeH, FLAG_W, stripeH + 0.6);
  }

  const cantonW = FLAG_W * (0.76 / 1.9);
  const cantonH = FLAG_H * (7 / 13);
  ctx.fillStyle = "#3C3B6E";
  ctx.fillRect(0, 0, cantonW, cantonH);

  ctx.fillStyle = "#F7F4EE";
  const starR = FLAG_H * 0.0616 * 0.5;
  for (let row = 0; row < 9; row += 1) {
    const stars = row % 2 === 0 ? 6 : 5;
    const y = FLAG_H * 0.054 * (row + 1);
    for (let col = 0; col < stars; col += 1) {
      const x = FLAG_H * (row % 2 === 0 ? 0.063 + col * 0.126 : 0.126 + col * 0.126);
      drawStar(ctx, x, y, starR);
    }
  }

  const image = ctx.getImageData(0, 0, FLAG_W, FLAG_H);
  const data = image.data;
  for (let y = 0; y < FLAG_H; y += 1) {
    for (let x = 0; x < FLAG_W; x += 1) {
      const i = (y * FLAG_W + x) * 4;
      const weave =
        Math.sin(x * 0.85) * 5 +
        Math.sin(y * 1.15) * 4 +
        Math.sin((x + y) * 0.37) * 3 +
        ((x * 13 + y * 7) % 9) - 4;
      data[i] = Math.max(0, Math.min(255, data[i] + weave));
      data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + weave));
      data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + weave * 0.85));
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvas;
}

function wavePoint(u: number, v: number, t: number, reduced: boolean): Point {
  const ease = u * u * (3 - 2 * u);
  const amp = reduced ? 0.42 : 1;
  const z =
    (      Math.sin(u * 7.4 - t * 2.35 + v * 1.15) * 22 +
      Math.sin(u * 12.8 - t * 3.55 + v * 2.3) * 11 +
      Math.sin(u * 4.2 - t * 1.25 - v * 0.85) * 8 +
      Math.sin(u * 18.6 - t * 4.4 + v * 3.1) * 4.2) *
    ease *
    amp;
  const y =
    (Math.sin(u * 6.1 - t * 2.05 + v * 0.7) * 10.5 +
      Math.sin(u * 10.4 - t * 3.2 + v * 1.6) * 5.2 +
      Math.sin(t * 0.7 + v * 2.2) * 2.1) *
      ease *
      amp +
    v * u * 5.5 * amp;
  const x = u * FLAG_W - z * 0.18 * ease;
  const dz =
    (Math.cos(u * 7.4 - t * 2.35 + v * 1.15) * 16 * 7.4 +
      Math.cos(u * 12.8 - t * 3.55 + v * 2.3) * 8.5 * 12.8) *
    ease;
  const light = Math.max(0.52, Math.min(1.28, 0.9 + dz * 0.012 - z * 0.006));
  return { x, y, z, light };
}

function drawTexturedTriangle(
  ctx: CanvasRenderingContext2D,
  texture: HTMLCanvasElement,
  d0: Point,
  d1: Point,
  d2: Point,
  s0x: number,
  s0y: number,
  s1x: number,
  s1y: number,
  s2x: number,
  s2y: number,
  dpr: number,
) {
  const denom = s0x * (s1y - s2y) + s1x * (s2y - s0y) + s2x * (s0y - s1y);
  if (Math.abs(denom) < 0.0001) return;
  const a = (d0.x * (s1y - s2y) + d1.x * (s2y - s0y) + d2.x * (s0y - s1y)) / denom;
  const b = (d0.y * (s1y - s2y) + d1.y * (s2y - s0y) + d2.y * (s0y - s1y)) / denom;
  const c = (d0.x * (s2x - s1x) + d1.x * (s0x - s2x) + d2.x * (s1x - s0x)) / denom;
  const d = (d0.y * (s2x - s1x) + d1.y * (s0x - s2x) + d2.y * (s1x - s0x)) / denom;
  const e = (d0.x * (s1x * s2y - s2x * s1y) + d1.x * (s2x * s0y - s0x * s2y) + d2.x * (s0x * s1y - s1x * s0y)) / denom;
  const f = (d0.y * (s1x * s2y - s2x * s1y) + d1.y * (s2x * s0y - s0x * s2y) + d2.y * (s0x * s1y - s1x * s0y)) / denom;

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(d0.x, d0.y);
  ctx.lineTo(d1.x, d1.y);
  ctx.lineTo(d2.x, d2.y);
  ctx.closePath();
  ctx.clip();
  ctx.setTransform(a * dpr, b * dpr, c * dpr, d * dpr, e * dpr, f * dpr);
  ctx.drawImage(texture, 0, 0);
  ctx.restore();

  const light = (d0.light + d1.light + d2.light) / 3;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(d0.x, d0.y);
  ctx.lineTo(d1.x, d1.y);
  ctx.lineTo(d2.x, d2.y);
  ctx.closePath();
  if (light < 1) {
    ctx.fillStyle = `rgba(18, 16, 22, ${(1 - light) * 0.72})`;
  } else {
    ctx.fillStyle = `rgba(255, 248, 230, ${(light - 1) * 0.55})`;
  }
  ctx.fill();
  ctx.restore();
}

function drawPole(ctx: CanvasRenderingContext2D, height: number) {
  const top = 8;
  const poleH = height - 10;
  const gradient = ctx.createLinearGradient(0, 0, POLE_W, 0);
  gradient.addColorStop(0, "#2a2118");
  gradient.addColorStop(0.28, "#6d5a45");
  gradient.addColorStop(0.5, "#c4b39a");
  gradient.addColorStop(0.72, "#5a4a38");
  gradient.addColorStop(1, "#1c1612");
  ctx.fillStyle = gradient;
  ctx.fillRect(4, top, POLE_W - 6, poleH);
  ctx.fillStyle = "#d7c4a4";
  ctx.beginPath();
  ctx.arc(4 + (POLE_W - 6) / 2, top - 1, 6.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#8a7358";
  ctx.beginPath();
  ctx.arc(4 + (POLE_W - 6) / 2, top - 1, 3.1, 0, Math.PI * 2);
  ctx.fill();
}

export function WavingFlag() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const texture = paintFlagTexture();
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let running = true;
    let dpr = 1;
    const started = performance.now();

    const resize = () => {
      const cssW = canvas.clientWidth || 220;
      const cssH = canvas.clientHeight || 128;
      dpr = Math.min(Math.max(window.devicePixelRatio || 1, 2), 2.5);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const render = (now: number) => {
      if (!running) return;
      const reduced = motion.matches;
      const t = reduced ? 1.15 : (now - started) / 1000;
      const cssW = canvas.clientWidth || 220;
      const cssH = canvas.clientHeight || 128;
      ctx.setTransform(canvas.width / cssW, 0, 0, canvas.height / cssH, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);

      const originX = POLE_W + 2;
      const originY = 16;
      const scaleX = (cssW - originX - 10) / FLAG_W;
      const scaleY = (cssH - originY - 18) / FLAG_H;

      drawPole(ctx, cssH);

      const points: Point[][] = [];
      for (let row = 0; row <= ROWS; row += 1) {
        const line: Point[] = [];
        const v = row / ROWS;
        for (let col = 0; col <= COLS; col += 1) {
          const u = col / COLS;
          const p = wavePoint(u, v, t, reduced);
          line.push({
            x: originX + p.x * scaleX,
            y: originY + (p.y + v * FLAG_H) * scaleY,
            z: p.z,
            light: p.light,
          });
        }
        points.push(line);
      }

      ctx.save();
      ctx.shadowColor = "rgba(0, 0, 0, 0.38)";
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 8;
      ctx.fillStyle = "rgba(0,0,0,0.01)";
      ctx.beginPath();
      ctx.moveTo(points[0][0].x, points[0][0].y);
      for (let col = 1; col <= COLS; col += 1) ctx.lineTo(points[0][col].x, points[0][col].y);
      for (let row = 1; row <= ROWS; row += 1) ctx.lineTo(points[row][COLS].x, points[row][COLS].y);
      for (let col = COLS - 1; col >= 0; col -= 1) ctx.lineTo(points[ROWS][col].x, points[ROWS][col].y);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      for (let row = 0; row < ROWS; row += 1) {
        for (let col = 0; col < COLS; col += 1) {
          const p00 = points[row][col];
          const p10 = points[row][col + 1];
          const p01 = points[row + 1][col];
          const p11 = points[row + 1][col + 1];
          const sx0 = (col / COLS) * FLAG_W;
          const sx1 = ((col + 1) / COLS) * FLAG_W;
          const sy0 = (row / ROWS) * FLAG_H;
          const sy1 = ((row + 1) / ROWS) * FLAG_H;
          drawTexturedTriangle(ctx, texture, p00, p10, p11, sx0, sy0, sx1, sy0, sx1, sy1, dpr);
          drawTexturedTriangle(ctx, texture, p00, p11, p01, sx0, sy0, sx1, sy1, sx0, sy1, dpr);
        }
      }

      if (!reduced) frame = window.requestAnimationFrame(render);
    };

    resize();
    render(performance.now());
    const onResize = () => {
      resize();
      if (motion.matches) render(performance.now());
    };
    const onMotion = () => {
      window.cancelAnimationFrame(frame);
      render(performance.now());
    };
    window.addEventListener("resize", onResize);
    motion.addEventListener("change", onMotion);
    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      motion.removeEventListener("change", onMotion);
    };
  }, []);

  return (
    <div className="hero-flag">
      <canvas ref={canvasRef} role="img" aria-label="American flag waving in the wind" />
    </div>
  );
}
