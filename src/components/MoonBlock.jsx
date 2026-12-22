import { CONFIG } from '../config.js';
import styles from './MoonBlock.module.css';

export default function MoonBlock({ register, blood })
{
  return (
    <div ref={register('moon', CONFIG.moon.depth)} className={styles.moonBlock} aria-hidden="true">
      <div className={styles.halo} />
      <div className={blood ? styles.haloBlood : styles.haloYellow} />
      <div className={blood ? `${styles.disc} ${styles.discBlood}` : styles.disc}>
        <img src={CONFIG.moon.image} alt="" className={styles.image} />
        <span className={`${styles.crater} ${styles.craterA}`} />
        <span className={`${styles.crater} ${styles.craterB}`} />
        <span className={`${styles.crater} ${styles.craterC}`} />
      </div>
    </div>
  );
}
