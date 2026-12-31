import type { Tweet } from '../../../sites/schema';
import { LinkedImage } from '../common/LinkedImage';
import { LinkList } from '../common/LinkList';
import { CoffeeCard } from './CoffeeCard';
import { ContactLinks } from './ContactLinks';
import { PinnedLabel } from './PinnedLabel';
import { TweetActions } from './TweetActions';
import { TweetAuthorLine } from './TweetAuthorLine';
import { TweetAvatar } from './TweetAvatar';
import styles from './TweetCard.module.css';

interface TweetCardProps {
  tweet: Tweet;
  id?: string | undefined;
}

export function TweetCard({ tweet, id }: TweetCardProps) {
  return (
    <article id={id} className={styles.tweetContainerWrapper}>
      {tweet.pinnedMsg && <PinnedLabel pinnedMessage={tweet.pinnedMsg} />}
      <div className={styles.tweetContainer}>
        <TweetAvatar />
        <div className={styles.eventContainer}>
          <TweetAuthorLine eventDate={tweet.eventDate} />
          <div
            className={styles.eventDescription}
            // Content is trusted HTML written by the site owner in the site config.
            dangerouslySetInnerHTML={{ __html: tweet.content }}
          />
          {tweet.extra && (
            <div className={styles.eventDescription}>
              {tweet.extra.type === 'project' && <LinkList links={tweet.extra.links} />}
              {tweet.extra.type === 'coffee' && <CoffeeCard />}
              {tweet.extra.type === 'contact' && <ContactLinks />}
            </div>
          )}
          {tweet.eventImg && <LinkedImage image={tweet.eventImg} href={tweet.tweetImgHref} />}
          <TweetActions />
        </div>
      </div>
    </article>
  );
}
