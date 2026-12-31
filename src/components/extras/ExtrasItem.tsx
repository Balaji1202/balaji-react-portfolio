import type { ExtraContent } from '../../../sites/schema';
import { LinkedImage } from '../common/LinkedImage';
import { ExtrasContent } from './ExtrasContent';
import styles from './ExtrasItem.module.css';

interface ExtrasItemProps {
  item: ExtraContent;
  /** Blog cards show the image above the text, project cards below it. */
  imagePosition: 'top' | 'bottom';
}

export function ExtrasItem({ item, imagePosition }: ExtrasItemProps) {
  return (
    <div className={styles.contentContainerWrapper}>
      <div className={styles.contentContainer}>
        <div className={styles.eventContainer}>
          {imagePosition === 'top' && (
            <LinkedImage image={item.image} href={item.imageHref} position="top" />
          )}
          <div className={styles.eventDescription}>
            <ExtrasContent
              content={item.content}
              links={item.links}
              tags={item.tags}
              title={item.title}
            />
          </div>
          {imagePosition === 'bottom' && <LinkedImage image={item.image} href={item.imageHref} />}
          {item.date && (
            <div className={styles.eventDate}>
              <span>{item.date}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
