import moonIcon from '@/assets/moon.svg';
import sunIcon from '@/assets/sun.svg';
import { cx } from '@/lib/cx';
import { useUiStore } from '@/stores/ui';
import styles from './ThemeSwitcher.module.css';

export function ThemeSwitcher() {
  const theme = useUiStore((state) => state.theme);
  const toggleTheme = useUiStore((state) => state.toggleTheme);
  const nextTheme = theme === 'light' ? 'dark' : 'light';
  return (
    <div className={cx(styles.themeSwitcher, styles.navLinksList)}>
      <button
        type="button"
        className={cx(styles.links, 'plain-button')}
        aria-label={`Switch to ${nextTheme} theme`}
        onClick={toggleTheme}
      >
        <img
          src={theme === 'light' ? moonIcon : sunIcon}
          alt=""
          className={styles.themeSwitcherImg}
        />
      </button>
    </div>
  );
}
