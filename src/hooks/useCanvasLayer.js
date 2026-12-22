import { useEffect, useRef } from 'react';

/**
 * Shared canvas particle layer: handles resize (devicePixelRatio),
 * reduced-motion (static single frame), and the rAF loop.
 * createParticles(w, h) -> array; draw(ctx, particle, w, h, t) updates+draws.
 */
export function useCanvasLayer(createParticles, draw)
{
  const canvasRef = useRef(null);
  const callbacks = useRef({ createParticles, draw });
  callbacks.current = { createParticles, draw };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduced = false; // always animate falling layers
    let particles = [];
    let raf;

    const resize = () =>
    {
      canvas.width = window.innerWidth * window.devicePixelRatio;
      canvas.height = window.innerHeight * window.devicePixelRatio;
      particles = callbacks.current.createParticles(canvas.width, canvas.height);
      if (reduced) render(0);
    };
    const render = (t) =>
    {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) callbacks.current.draw(ctx, p, canvas.width, canvas.height, t, reduced);
    };
    const loop = (t) => { render(t); raf = requestAnimationFrame(loop); };

    resize();
    window.addEventListener('resize', resize);
    if (!reduced) raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);

  return canvasRef;
}

export const rand = (min, max) => min + Math.random() * (max - min);
