import { useState } from 'react';
import styles from './Hero.module.css';

export default function Hero({ name, debug, onUpdateName })
{
  const [draft, setDraft] = useState('');

  const submit = (e) =>
  {
    e.preventDefault();
    if (draft.trim()) onUpdateName(draft);
  };

  return (
    <header className={styles.hero}>
      <h1 className={styles.title}>
        {name && <><span className={styles.name}>{name}</span>，</>}聖誕快樂<span className={styles.exclaim}>！</span>
      </h1>
      <h2 className={styles.subtitle}>
        很高興在 {new Date().getFullYear()} 很高興我們能一起留下回憶<span className={styles.exclaim}>！</span>我們一起期待 {new Date().getFullYear() + 1}<span className={styles.exclaim}>。</span>
      </h2>
      <p className={styles.small}>let's get happy!</p>
      {debug && (
      <form className={styles.form} onSubmit={submit}>
        <input
          className={styles.input}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="輸入名字，換上你的祝福"
          aria-label="名字"
        />
        <button className={styles.button} type="submit">換上名字</button>
      </form>
      )}
    </header>
  );
}
