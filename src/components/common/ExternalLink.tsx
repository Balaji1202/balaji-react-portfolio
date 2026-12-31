import type { ReactNode } from 'react';
import styles from './ExternalLink.module.css';

interface ExternalLinkProps {
  href: string;
  display: string;
  /** The icon drawn before the text. */
  children: ReactNode;
}

export function ExternalLink({ href, display, children }: ExternalLinkProps) {
  return (
    <a className={styles.slotLink} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className={styles.slotLinkText}>{display}</span>
    </a>
  );
}
