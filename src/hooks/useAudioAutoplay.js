import { useEffect, useRef, useState } from 'react';

export function useAudioAutoplay(src)
{
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;
    const tryPlay = () => audio.play().then(() => setPlaying(true)).catch(() => {});
    tryPlay(); // autoplay attempt; browsers may block with sound
    const events = ['pointerdown', 'touchstart', 'keydown'];
    const once = () => { tryPlay(); events.forEach((e) => window.removeEventListener(e, once)); };
    events.forEach((e) => window.addEventListener(e, once));
    return () => events.forEach((e) => window.removeEventListener(e, once));
  }, [src]);

  const toggle = () =>
  {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) audio.play().then(() => setPlaying(true)).catch(() => {});
    else
    {
      audio.pause();
      setPlaying(false);
    }
  };

  return { audioRef, playing, toggle };
}
