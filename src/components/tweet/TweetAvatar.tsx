import { imageUrl, site } from '@/site';
import styles from './TweetAvatar.module.css';

export function TweetAvatar() {
  return <img className={styles.profileImage} src={imageUrl(site.profileHandler.image)} alt="" />;
}
