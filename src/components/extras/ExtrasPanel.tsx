import { cx } from '@/lib/cx';
import { site } from '@/site';
import { ExtrasCard } from './ExtrasCard';
import styles from './ExtrasPanel.module.css';
import { ExtrasPanelTitle } from './ExtrasPanelTitle';
import { SiteCredit } from './SiteCredit';

interface ExtrasPanelProps {
  className?: string | undefined;
}

export function ExtrasPanel({ className }: ExtrasPanelProps) {
  return (
    <div className={cx(styles.extrasPanel, className)}>
      <ExtrasPanelTitle />
      {site.extras.map((extra) => (
        <ExtrasCard key={extra.headerTitle} extra={extra} />
      ))}
      <SiteCredit />
    </div>
  );
}
