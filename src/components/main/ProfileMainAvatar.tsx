import { site, siteImage } from '@/site';
import styles from './ProfileMainAvatar.module.css';

// Width and height let the browser size the avatar before it loads.
const avatar = siteImage(site.avatar.img);

export function ProfileMainAvatar() {
  return (
    <div className={styles.mainAvatarWrapper}>
      <div className={styles.avatarWrapper}>
        <img
          className={styles.mainAvatar}
          src={avatar.src}
          width={avatar.width}
          height={avatar.height}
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
