import { site } from '@/site';
import styles from './SiteCredit.module.css';

export function SiteCredit() {
  return (
    <div className={styles.disclaimerText}>
      <s>Designed and</s> Developed with &hearts; by{' '}
      <a
        className={styles.disclaimerAnchor}
        target="_blank"
        rel="noopener noreferrer"
        href="https://twitter.com/heybalajisv"
      >
        Balaji
      </a>
      .
      <p>
        This is a design inspired from{' '}
        <a
          href="https://twitter.com"
          className={styles.disclaimerAnchor}
          target="_blank"
          rel="noopener noreferrer"
        >
          {/* Spaces inside the link, as the Vue template renders them. */} Twitter&apos;s{' '}
        </a>{' '}
        user profile page.
      </p>
      {site.footerNote && <p className={styles.footerNote}>{site.footerNote}</p>}
    </div>
  );
}
