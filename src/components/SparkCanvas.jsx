import { useCanvasLayer, rand } from '../hooks/useCanvasLayer.js';
import { CONFIG } from '../config.js';
import styles from './CanvasLayer.module.css';

// Gold sparks: small, fast, color by height (light yellow up high ->
// deep orange down low) with per-particle hue jitter, glow + twinkle,
// and a white rim line from right (3 o'clock) to bottom (6 o'clock).
const STOPS = [
  [0, [255, 246, 180]],   // light yellow
  [0.4, [255, 205, 80]],  // gold
  [0.75, [255, 150, 40]], // orange
  [1, [230, 90, 10]],     // deep orange
];
function colorAt(t)
{
  for (let i = 1; i < STOPS.length; i++)
  {
    if (t <= STOPS[i][0])
    {
      const [t0, c0] = STOPS[i - 1];
      const [t1, c1] = STOPS[i];
      const k = (t - t0) / (t1 - t0);
      return c0.map((v, j) => Math.round(v + (c1[j] - v) * k));
    }
  }
  return STOPS.at(-1)[1];
}

export default function SparkCanvas()
{
  const [minSpeed, maxSpeed] = CONFIG.speeds.spark;
  const canvasRef = useCanvasLayer(
    (w, h) => Array.from({ length: Math.min(160, Math.floor(w / 8)) }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: rand(2, 7.5) * window.devicePixelRatio,
      speed: rand(minSpeed, maxSpeed) * window.devicePixelRatio,
      sway: Math.random() * Math.PI * 2,
      phase: Math.random() * Math.PI * 2,
      hueJitter: rand(-0.12, 0.12),
    })),
    (ctx, p, w, h, t, reduced) => {
      if (!reduced)
      {
        p.y += p.speed;
        p.sway += 0.02;
        p.x += Math.sin(p.sway) * 0.8 * window.devicePixelRatio;
        if (p.y > h + 8)
        {
          p.y = -8;
          p.x = Math.random() * w;
        }
      }
      const heightT = Math.max(0, Math.min(1, p.y / h + p.hueJitter));
      const [r, g, b] = colorAt(heightT);
      const twinkle = reduced ? 0.85 : 0.55 + 0.45 * Math.sin(t / 180 + p.phase);

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.globalAlpha = twinkle;
      ctx.shadowColor = `rgba(${r},${g},${b},0.9)`;
      ctx.shadowBlur = p.r * 2.2;
      const grad = ctx.createRadialGradient(-p.r * 0.35, -p.r * 0.35, p.r * 0.1, 0, 0, p.r);
      grad.addColorStop(0, 'rgba(255,255,240,1)');
      grad.addColorStop(0.45, `rgb(${r},${g},${b})`);
      grad.addColorStop(1, `rgba(${Math.round(r * 0.75)},${Math.round(g * 0.6)},${b},1)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, p.r, 0, Math.PI * 2);
      ctx.fill();
      // white rim: right (0 rad) to bottom (PI/2)
      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(255,255,255,0.95)';
      ctx.lineWidth = Math.max(1, p.r * 0.22);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 0, p.r - ctx.lineWidth * 0.4, 0, Math.PI / 2);
      ctx.stroke();
      ctx.restore();
    },
  );
  return <canvas ref={canvasRef} className={`${styles.layer} ${styles.spark}`} aria-hidden="true" />;
}
