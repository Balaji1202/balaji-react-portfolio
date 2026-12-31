import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import { useUiStore } from '@/stores/ui';
import styles from './NavigationItem.module.css';

interface NavigationItemProps {
  navName: string;
  href: string;
  className?: string;
  /** The icon drawn before the name. */
  children: ReactNode;
}

export function NavigationItem({ navName, href, className, children }: NavigationItemProps) {
  const isActive = useUiStore((state) => state.activeSection === href);
  const goToSection = useUiStore((state) => state.goToSection);
  return (
    <div className={cx(styles.navItems, className)}>
      <button
        type="button"
        className={cx(styles.navLink, 'plain-button', isActive && styles.linkActiveStyle)}
        aria-current={isActive ? 'true' : undefined}
        aria-label={navName}
        onClick={() => {
          goToSection(href, { highlight: true });
        }}
      >
        {children}
        <span className={styles.navText}>{navName}</span>
      </button>
    </div>
  );
}
