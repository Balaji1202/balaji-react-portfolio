import styles from './App.module.css';
import { ExtrasPanel } from './components/extras/ExtrasPanel';
import { MainPanel } from './components/main/MainPanel';
import { NavigationPanel } from './components/navigation/NavigationPanel';

export function App() {
  return (
    <div className={styles.app}>
      <nav className={styles.col1} aria-label="Sections">
        <NavigationPanel />
      </nav>
      <div id="main-col" className={styles.mainCol}>
        <main id="col2" className={styles.col2}>
          <MainPanel />
        </main>
        <aside className={styles.col3}>
          <ExtrasPanel />
        </aside>
      </div>
    </div>
  );
}
