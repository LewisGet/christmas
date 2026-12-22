import { useCanvasLayer, rand } from '../hooks/useCanvasLayer.js';
import styles from './CanvasLayer.module.css';

// Blood mode only: fast red rain streaks. Snow layer stays mounted but hidden.
export default function BloodRainCanvas()
{
  const canvasRef = useCanvasLayer(
    (w, h) => Array.from({ length: Math.min(260, Math.floor(w / 5)) }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      length: rand(14, 34) * window.devicePixelRatio,
      speed: rand(9, 16) * window.devicePixelRatio,
      alpha: rand(0.35, 0.85),
    })),
    (ctx, drop, w, h, _t, reduced) => {
      if (!reduced)
      {
        drop.y += drop.speed;
        drop.x += drop.speed * 0.12;
        if (drop.y > h + 40)
        {
          drop.y = -40;
          drop.x = Math.random() * w;
        }
      }
      ctx.save();
      ctx.globalAlpha = drop.alpha;
      ctx.strokeStyle = '#c1121f';
      ctx.lineWidth = Math.max(1.2, 1.6 * window.devicePixelRatio);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(drop.x, drop.y);
      ctx.lineTo(drop.x - drop.length * 0.12, drop.y - drop.length);
      ctx.stroke();
      ctx.restore();
    },
  );
  return <canvas ref={canvasRef} className={`${styles.layer} ${styles.snow}`} aria-hidden="true" />;
}
