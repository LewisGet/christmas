import { CONFIG } from '../config.js';
import MoonBlock from './MoonBlock.jsx';
import StarsBlock from './StarsBlock.jsx';
import styles from './ParallaxStage.module.css';

export default function ParallaxStage({ register, blood })
{
  return (
    <div className={styles.stage}>
      {CONFIG.layers.map((layer, i) => (
        <div
          key={layer.id}
          ref={register(layer.id, layer.depth)}
          className={styles.layer}
          style={{ zIndex: i + 1 }}
        >
          <img src={blood && layer.bloodSrc ? layer.bloodSrc : layer.src} alt={layer.alt} className={styles.image} />
        </div>
      ))}
      <StarsBlock register={register} />
      <MoonBlock register={register} blood={blood} />
    </div>
  );
}
