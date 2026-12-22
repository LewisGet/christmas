import { useCanvasLayer, rand } from '../hooks/useCanvasLayer.js';
import { CONFIG } from '../config.js';
import styles from './CanvasLayer.module.css';

export default function SnowCanvas({ hidden })
{
  const [minSpeed, maxSpeed] = CONFIG.speeds.snow;
  const canvasRef = useCanvasLayer(
    (w, h) => Array.from({ length: Math.min(220, Math.floor(w / 6)) }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: rand(0.8, 3) * window.devicePixelRatio,
      speed: rand(minSpeed, maxSpeed) * window.devicePixelRatio,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: rand(0.005, 0.025),
      alpha: rand(0.35, 0.95),
    })),
    (ctx, f, w, h, _t, reduced) => {
      if (!reduced)
      {
        f.y += f.speed;
        f.sway += f.swaySpeed;
        f.x += Math.sin(f.sway) * 0.6 * window.devicePixelRatio;
        if (f.y > h + 4)
        {
          f.y = -4;
          f.x = Math.random() * w;
        }
        if (f.x > w + 4) f.x = -4; else if (f.x < -4) f.x = w + 4;
      }
      ctx.globalAlpha = f.alpha;
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    },
  );
  return <canvas ref={canvasRef} className={`${styles.layer} ${styles.snow}`} style={{ display: hidden ? 'none' : undefined }} aria-hidden="true" />;
}
