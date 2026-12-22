import styles from './Controls.module.css';

export default function Controls({ debug, mode, onRequestGyro, playing, onToggleAudio })
{
  if (!debug)
  {
    return null; // clean greeting card: no buttons, no status text
  }

  return (
    <>
      <div className={styles.status}>
        {mode === 'gyro' && '陀螺儀視差已啟用，傾斜手機試試'}
        {mode === 'scroll' && '捲動視差中（傾斜或捲動頁面）'}
        {mode === 'needs-permission' && '點按鈕允許陀螺儀，或直接捲動'}
      </div>
      {mode === 'needs-permission' && (
        <button type="button" className={styles.gyroButton} onClick={onRequestGyro}>
          啟用陀螺儀視差
        </button>
      )}
      <button type="button" className={styles.audioButton} onClick={onToggleAudio} aria-label="音樂開關">
        {playing ? '♪ 音樂播放中' : '♪ 播放音樂'}
      </button>
    </>
  );
}
