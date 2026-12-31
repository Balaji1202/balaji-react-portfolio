import { imageUrl, site } from '@/site';
import styles from './HeaderPanel.module.css';
import { ThemeSwitcher } from './ThemeSwitcher';

export function HeaderPanel() {
  return (
    <div className={styles.headerRow}>
      <div className={styles.headerPanel}>
        <div className={styles.headerAvatarDiv}>
          <img src={imageUrl(site.header.image)} alt="" className={styles.headerAvatar} />
        </div>
        <div className={styles.mainText}>
          <span className={styles.nameText}>{site.header.name}</span>
          <span className={styles.subText}>{site.header.subText}</span>
        </div>
        <div className={styles.themeSwitcher}>
          <ThemeSwitcher />
        </div>
      </div>
    </div>
  );
}
