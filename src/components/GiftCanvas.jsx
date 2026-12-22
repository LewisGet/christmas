import { useCanvasLayer, rand } from '../hooks/useCanvasLayer.js';
import { CONFIG } from '../config.js';
import styles from './CanvasLayer.module.css';

const COLORS = ['#c62828', '#2e7d32', '#1565c0', '#6a1b9a', '#ef6c00'];

function drawGift(ctx, p)
{
  const s = p.size;
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);
  ctx.fillStyle = p.color;
  ctx.fillRect(-s / 2, -s / 2, s, s);
  ctx.strokeStyle = 'rgba(20, 10, 5, 0.75)'; // thick outer outline
  ctx.lineWidth = Math.max(3, s * 0.14);
  ctx.strokeRect(-s / 2, -s / 2, s, s);
  ctx.fillStyle = 'rgba(255,215,130,0.95)';
  ctx.fillRect(-s * 0.09, -s / 2, s * 0.18, s); // vertical ribbon
  ctx.fillRect(-s / 2, -s * 0.09, s, s * 0.18); // horizontal ribbon
  ctx.strokeStyle = 'rgba(255,215,130,0.95)';
  ctx.lineWidth = Math.max(1.5, s * 0.07);
  for (const dir of [-1, 1]) // bow loops
  {
    ctx.beginPath();
    ctx.ellipse(dir * s * 0.18, -s * 0.62, s * 0.2, s * 0.12, dir * 0.6, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

function drawSkull(ctx, p)
{
  const s = p.size;
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);
  ctx.fillStyle = '#e8e3d5';
  ctx.strokeStyle = 'rgba(20, 10, 5, 0.75)';
  ctx.lineWidth = Math.max(2, s * 0.09);
  ctx.beginPath();
  ctx.ellipse(0, -s * 0.08, s * 0.42, s * 0.46, 0, 0, Math.PI * 2); // cranium
  ctx.fill();
  ctx.stroke();
  ctx.fillRect(-s * 0.24, s * 0.22, s * 0.48, s * 0.3); // jaw
  ctx.strokeRect(-s * 0.24, s * 0.22, s * 0.48, s * 0.3);
  ctx.fillStyle = '#1a0505';
  for (const dir of [-1, 1]) // eye sockets
  {
    ctx.beginPath();
    ctx.ellipse(dir * s * 0.17, -s * 0.08, s * 0.11, s * 0.14, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.beginPath(); // nose
  ctx.moveTo(0, s * 0.08);
  ctx.lineTo(-s * 0.07, s * 0.24);
  ctx.lineTo(s * 0.07, s * 0.24);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(20, 10, 5, 0.6)';
  ctx.lineWidth = Math.max(1, s * 0.04);
  for (const x of [-0.12, 0, 0.12]) // teeth
  {
    ctx.beginPath();
    ctx.moveTo(s * x, s * 0.3);
    ctx.lineTo(s * x, s * 0.5);
    ctx.stroke();
  }
  ctx.restore();
}

export default function GiftCanvas({ blood })
{
  const [minSpeed, maxSpeed] = CONFIG.speeds.gift;
  const canvasRef = useCanvasLayer(
    (w, h) => Array.from({ length: 26 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: rand(18, 40) * window.devicePixelRatio,
      speed: rand(minSpeed, maxSpeed) * window.devicePixelRatio,
      sway: Math.random() * Math.PI * 2,
      rotation: rand(-0.4, 0.4),
      spin: rand(-0.008, 0.008),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    })),
    (ctx, p, w, h, _t, reduced) => {
      if (!reduced)
      {
        p.y += p.speed;
        p.sway += 0.012;
        p.x += Math.sin(p.sway) * 0.9 * window.devicePixelRatio;
        p.rotation += p.spin;
        if (p.y > h + 50)
        {
          p.y = -50;
          p.x = Math.random() * w;
        }
      }
      if (blood)
      {
        drawSkull(ctx, p);
      }
      else
      {
        drawGift(ctx, p);
      }
    },
  );
  return <canvas ref={canvasRef} className={`${styles.layer} ${styles.gift}`} aria-hidden="true" />;
}
