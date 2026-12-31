import { imageUrl, site } from '@/site';
import styles from './ProfileMainAvatar.module.css';

export function ProfileMainAvatar() {
  return (
    <div className={styles.mainAvatarWrapper}>
      <div className={styles.avatarWrapper}>
        <img
          className={styles.mainAvatar}
          src={imageUrl(site.avatar.img)}
          alt={site.profile.name}
        />
      </div>
      <a
        className={styles.followAnchor}
        href={site.avatar.followUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className={styles.followLink}>
          <span>Follow</span>
        </div>
      </a>
    </div>
  );
}
