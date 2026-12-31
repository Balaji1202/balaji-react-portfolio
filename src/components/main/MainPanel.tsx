import { site, siteImage } from '@/site';
import { ExtrasPanel } from '../extras/ExtrasPanel';
import { TweetCard } from '../tweet/TweetCard';
import { HeaderPanel } from './HeaderPanel';
import { MainProfileInfo } from './MainProfileInfo';
import styles from './MainPanel.module.css';
import { ProfileMainAvatar } from './ProfileMainAvatar';

// Width and height let the browser reserve the banner's space before it loads.
const banner = siteImage(site.header.background);

export function MainPanel() {
  return (
    <div className={styles.mainPanel}>
      <HeaderPanel />
      <div className={styles.mainContent}>
        <div id="home" className={styles.headerBanner}>
          <img
            className={styles.headerImage}
            src={banner.src}
            width={banner.width}
            height={banner.height}
            alt=""
          />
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
