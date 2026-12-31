import { cx } from '@/lib/cx';
import { siteImage } from '@/site';
import styles from './LinkedImage.module.css';

interface LinkedImageProps {
  image?: string | undefined;
  href?: string | undefined;
  /** Where the image sits relative to the text, which decides its outer margin. */
  position?: 'top' | 'bottom';
}

export function LinkedImage({ image, href, position = 'bottom' }: LinkedImageProps) {
  if (!image) return null;
  const photo = siteImage(image);
  const img = (
    <div className={styles.tweetImageContainer}>
      <img
        loading="lazy"
        decoding="async"
        className={cx(
          styles.eventImage,
          position === 'top' ? styles.eventImageTop : styles.eventImageBottom,
        )}
        src={photo.src}
        width={photo.width}
        height={photo.height}
        alt=""
      />
    </div>
  );
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {img}
    </a>
  ) : (
    <div>{img}</div>
  );
}
