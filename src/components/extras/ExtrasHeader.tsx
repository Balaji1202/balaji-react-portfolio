import { LinkedImage } from '../common/LinkedImage';
import styles from './ExtrasHeader.module.css';

interface ExtrasHeaderProps {
  headerTitle: string;
  image?: string | undefined;
}

export function ExtrasHeader({ headerTitle, image }: ExtrasHeaderProps) {
  return (
    <div
      className={styles.contentContainerWrapper}
      style={{ borderTopRightRadius: '1rem', borderTopLeftRadius: '1rem', pointerEvents: 'none' }}
    >
      <div className={styles.contentContainer}>
        <div className={styles.eventContainer}>
          <div className={styles.eventDescription}>
            <span style={{ fontSize: '20px', fontWeight: 600 }}>{headerTitle}</span>
          </div>
          <LinkedImage image={image} />
        </div>
      </div>
    </div>
  );
}
