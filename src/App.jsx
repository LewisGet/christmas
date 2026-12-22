import { CONFIG } from './config.js';
import { useHashName } from './hooks/useHashName.js';
import { useParallax } from './hooks/useParallax.js';
import { useAudioAutoplay } from './hooks/useAudioAutoplay.js';
import SnowCanvas from './components/SnowCanvas.jsx';
import BloodRainCanvas from './components/BloodRainCanvas.jsx';
import SparkCanvas from './components/SparkCanvas.jsx';
import GiftCanvas from './components/GiftCanvas.jsx';
import ParallaxStage from './components/ParallaxStage.jsx';
import Hero from './components/Hero.jsx';
import Controls from './components/Controls.jsx';
import styles from './App.module.css';

export default function App()
{
  const { name, debug, blood, updateName } = useHashName();
  const { register, mode, requestGyro } = useParallax();
  const { audioRef, playing, toggle } = useAudioAutoplay(blood ? CONFIG.audio.bloodSrc : CONFIG.audio.src);

  return (
    <div className={styles.app}>
      <SnowCanvas hidden={blood} />
      {blood && <BloodRainCanvas />}
      <SparkCanvas />
      <GiftCanvas blood={blood} />
      <main className={styles.main}>
        <Hero name={name} debug={debug} onUpdateName={updateName} />
        <ParallaxStage register={register} blood={blood} />
        <Controls
          debug={debug}
          mode={mode}
          onRequestGyro={requestGyro}
          playing={playing}
          onToggleAudio={toggle}
        />
      </main>
      <div className={styles.spacer} aria-hidden="true" />
      <audio ref={audioRef} src={blood ? CONFIG.audio.bloodSrc : CONFIG.audio.src} autoPlay loop preload="auto" />
    </div>
  );
}
