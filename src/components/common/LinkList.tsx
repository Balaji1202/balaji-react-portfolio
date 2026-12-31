import type { Link } from '../../../sites/schema';
import { LinkIcon } from '../icons/LinkIcon';
import { ExternalLink } from './ExternalLink';
import styles from './LinkList.module.css';

interface LinkListProps {
  links: Link[];
}

export function LinkList({ links }: LinkListProps) {
  return (
    <div className={styles.projectLinks}>
      {links.map((link) => (
        <ExternalLink key={link.href + link.name} href={link.href} display={link.name}>
          <LinkIcon type={link.type} />
        </ExternalLink>
      ))}
    </div>
  );
}
