import styles from './ExtrasFooter.module.css';

interface ExtrasFooterProps {
  footerTitle: string;
  footerLink: string;
}

export function ExtrasFooter({ footerTitle, footerLink }: ExtrasFooterProps) {
  return (
    <a
      href={footerLink}
      target="_blank"
      rel="noopener noreferrer"
      style={{ textDecoration: 'none' }}
    >
      <div
        className={styles.contentContainerWrapper}
        style={{ borderBottomRightRadius: '1rem', borderBottomLeftRadius: '1rem' }}
      >
        <div className={styles.contentContainer}>
          <div className={styles.eventContainer}>
            <div className={styles.eventDescription}>
              <span style={{ fontSize: '16px', fontWeight: 600, color: 'rgb(29, 161, 242)' }}>
                {footerTitle}
              </span>
            </div>
          </div>
        </div>
      </div>
    </a>
  );
}
