import { useEffect, useRef, useState } from 'react';

/**
 * Gyroscope parallax first; scroll parallax as fallback.
 * Returns a ref callback registry: register(id, depth) -> ref,
 * and the current mode: 'gyro' | 'scroll' | 'needs-permission'.
 */
export function useParallax()
{
  const nodes = useRef(new Map());
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const gyroActive = useRef(false);
  const [mode, setMode] = useState('scroll');

  const register = (id, depth) => (node) =>
  {
    if (node) nodes.current.set(id, { node, depth });
    else nodes.current.delete(id);
  };

  useEffect(() => {
    let raf;
    const loop = () =>
    {
      current.current.x += (target.current.x - current.current.x) * 0.06;
      current.current.y += (target.current.y - current.current.y) * 0.06;
      for (const { node, depth } of nodes.current.values())
      {
        node.style.transform =
          `translate3d(${(-current.current.x * depth).toFixed(2)}px, ` +
          `${(-current.current.y * depth).toFixed(2)}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const onScroll = () =>
    {
      if (gyroActive.current) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      target.current = { x: 0, y: p * 2 - 1 };
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const startGyro = () =>
  {
    const onOrientation = (e) =>
    {
      if (e.gamma === null || e.beta === null) return;
      gyroActive.current = true;
      setMode('gyro');
      const clamp = (v) => Math.max(-1, Math.min(1, v));
      target.current = { x: clamp(e.gamma / 30), y: clamp((e.beta - 45) / 30) };
    };
    window.addEventListener('deviceorientation', onOrientation);
  };

  useEffect(() => {
    if (typeof DeviceOrientationEvent === 'undefined') return;
    if (typeof DeviceOrientationEvent.requestPermission === 'function')
    {
      setMode('needs-permission'); // iOS 13+: needs a user gesture
    } else
    {
      startGyro();
    }
  }, []);

  const requestGyro = async () =>
  {
    try
    {
      const result = await DeviceOrientationEvent.requestPermission();
      if (result === 'granted') startGyro();
      else setMode('scroll');
    } catch
    {
      setMode('scroll');
    }
  };

  return { register, mode, requestGyro };
}
