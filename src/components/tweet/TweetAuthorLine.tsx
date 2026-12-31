import { site } from '@/site';
import { VerifiedBadge } from '../icons/VerifiedBadge';
import styles from './TweetAuthorLine.module.css';

interface TweetAuthorLineProps {
  eventDate: string;
}

export function TweetAuthorLine({ eventDate }: TweetAuthorLineProps) {
  return (
    <div className={styles.profileText}>
      <div className={styles.profileName}>{site.profileHandler.name}</div>
      <VerifiedBadge className={styles.verifiedBadge} />
      <div className={styles.profileHandle}>{site.profileHandler.handle}</div>
      <div className={`${styles.profileStore} ${styles.profileStoreDot}`}>·</div>
      <div className={styles.profileStore}>{eventDate}</div>
    </div>
  );
}
