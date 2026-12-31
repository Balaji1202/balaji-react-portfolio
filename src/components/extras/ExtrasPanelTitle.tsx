import styles from './ExtrasPanelTitle.module.css';

export function ExtrasPanelTitle() {
  return (
    <div className={styles.extrasTitleWrapper}>
      <span className={styles.extrasTitle}>You might also like</span>
    </div>
  );
}
