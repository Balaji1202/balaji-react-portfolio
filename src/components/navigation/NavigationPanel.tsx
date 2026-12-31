import { cx } from '@/lib/cx';
import { site } from '@/site';
import { NavigationIcon } from '../icons/NavigationIcon';
import { ContactButton } from './ContactButton';
import { NavigationItem } from './NavigationItem';
import styles from './NavigationPanel.module.css';
import { PageLogo } from './PageLogo';
import { ProfileHandler } from './ProfileHandler';

export function NavigationPanel() {
  return (
    <div className={cx(styles.navigationColumn, !site.header.logo && styles.nonLogoMargin)}>
      <div className={cx(styles.navigations, styles.navigationWrapper)}>
        {site.header.logo && <PageLogo logo={site.header.logo} />}
        {site.navigations.map((navigation, index) => (
          <NavigationItem
            // Navigation items never reorder, so the index is a stable key (as in the Vue version).
            key={index}
            className={navigation.subnav ? styles.subNavs : undefined}
            navName={navigation.name}
            href={navigation.href}
          >
            <NavigationIcon icon={navigation.icon} />
          </NavigationItem>
        ))}
        {site.contacts && <ContactButton />}
        <ProfileHandler />
      </div>
    </div>
  );
}
