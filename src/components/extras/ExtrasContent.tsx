import type { Link } from '../../../sites/schema';
import { LinkList } from '../common/LinkList';
import { TagIcon } from '../icons/TagIcon';
import styles from './ExtrasContent.module.css';

interface ExtrasContentProps {
  title: string;
  content: string;
  tags?: string | undefined;
  links: Link[];
}

export function ExtrasContent({ title, content, tags, links }: ExtrasContentProps) {
  return (
    <div>
      <span style={{ fontWeight: 600, fontSize: '17px', color: 'rgb(101, 119, 134)' }}>
        {title}
      </span>
      <p style={{ marginTop: '0.5rem' }}>{content}</p>
      {tags && (
        <>
          <TagIcon />
          {/* Spaces kept from the original design: one between the tag icon and the text. */}
          <span className={styles.projectSubText}>{` ${tags} `}</span>
        </>
      )}
      <LinkList links={links} />
    </div>
  );
}
