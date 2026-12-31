import { imageUrl, site } from '@/site';
import { ExtrasPanel } from '../extras/ExtrasPanel';
import { TweetCard } from '../tweet/TweetCard';
import { HeaderPanel } from './HeaderPanel';
import { MainProfileInfo } from './MainProfileInfo';
import styles from './MainPanel.module.css';
import { ProfileMainAvatar } from './ProfileMainAvatar';

export function MainPanel() {
  return (
    <div className={styles.mainPanel}>
      <HeaderPanel />
      <div className={styles.mainContent}>
        <div id="home" className={styles.headerBanner}>
          <img className={styles.headerImage} src={imageUrl(site.header.background)} alt="" />
        </div>
        <ProfileMainAvatar />
        <MainProfileInfo id="explore" />
        {site.tweets.map((tweet, index) => (
          <TweetCard key={tweet.id ?? index} id={tweet.id} tweet={tweet} />
        ))}
      </div>
      <ExtrasPanel className={styles.mainColWrap} />
    </div>
  );
}
