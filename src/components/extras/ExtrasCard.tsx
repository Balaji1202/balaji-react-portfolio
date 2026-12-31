import type { Extra } from '../../../sites/schema';
import styles from './ExtrasCard.module.css';
import { ExtrasFooter } from './ExtrasFooter';
import { ExtrasHeader } from './ExtrasHeader';
import { ExtrasItem } from './ExtrasItem';

interface ExtrasCardProps {
  extra: Extra;
}

export function ExtrasCard({ extra }: ExtrasCardProps) {
  return (
    <section className={styles.extrasWrapper} aria-label={extra.headerTitle}>
      <ExtrasHeader headerTitle={extra.headerTitle} image={extra.image} />
      {extra.contents.map((item) => (
        <ExtrasItem
          key={item.title}
          item={item}
          imagePosition={extra.type === 'blogs' ? 'top' : 'bottom'}
        />
      ))}
      <ExtrasFooter footerTitle={extra.footerTitle} footerLink={extra.footerLink} />
    </section>
  );
}
