import { site } from '@/site';
import { ContactIcon } from '../icons/ContactIcon';
import styles from './ContactLinks.module.css';

export function ContactLinks() {
  return (
    <div className={styles.contactTweet}>
      {(site.contacts ?? []).map((contact) => (
        <a
          key={contact.href}
          href={contact.href}
          aria-label={contact.logo}
          target="_blank"
          rel="noopener noreferrer"
        >
          <ContactIcon logo={contact.logo} />
        </a>
      ))}
    </div>
  );
}
