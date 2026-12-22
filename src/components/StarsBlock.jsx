import { CONFIG } from '../config.js';
import { useCanvasLayer, rand } from '../hooks/useCanvasLayer.js';
import styles from './StarsBlock.module.css';

// Independent floating white stars: spark-like glow, but they hover in the
// upper sky instead of falling. No halo background.
export default function StarsBlock({ register })
{
  const canvasRef = useCanvasLayer(
    (w, h) => Array.from({ length: 90 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h * 0.55,
      radius: rand(1.2, 3.2) * window.devicePixelRatio,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: rand(0.6, 1.8),
      drift: rand(2, 7) * window.devicePixelRatio,
    })),
    (ctx, star, _w, _h, t, reduced) => {
      const time = reduced ? 0 : t / 1000;
      const twinkle = 0.55 + 0.45 * Math.sin(time * star.twinkleSpeed + star.phase);
      const x = star.x + Math.sin(time * 0.3 + star.phase) * star.drift;
      const y = star.y + Math.cos(time * 0.22 + star.phase) * star.drift * 0.6;
      ctx.save();
      ctx.globalAlpha = twinkle;
      ctx.shadowColor = 'rgba(255, 255, 255, 0.9)';
      ctx.shadowBlur = star.radius * 4;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(x, y, star.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = Math.max(1, star.radius * 0.35);
      ctx.beginPath();
      ctx.arc(x, y, star.radius, Math.PI * 0.05, Math.PI * 0.55); // white rim, right to bottom
      ctx.stroke();
      ctx.restore();
    },
  );

  return (
    <div ref={register('stars', CONFIG.stars.depth)} className={styles.starsBlock} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  );
}
