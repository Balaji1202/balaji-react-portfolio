import { create } from 'zustand';

export type Theme = 'light' | 'dark';

// Kept from the original site so returning visitors keep their theme.
const THEME_STORAGE_KEY = 'userLastPreferedTheme';

function readStoredTheme(): Theme {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable in private browsing; the theme still applies for this visit.
  }
}

interface UiState {
  theme: Theme;
  /** The navigation item shown as selected; null once the contact button is used. */
  activeSection: string | null;
  toggleTheme: () => void;
  goToSection: (id: string, options: { highlight: boolean }) => void;
}

export const useUiStore = create<UiState>()((set) => ({
  theme: readStoredTheme(),
  activeSection: 'home',
  toggleTheme: () => {
    set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' }));
  },
  goToSection: (id, options) => {
    set({ activeSection: options.highlight ? id : null });
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ block: 'center', behavior: 'smooth' });
  },
}));

// Mirror the theme onto <html> and into storage now and on every change.
applyTheme(useUiStore.getState().theme);
useUiStore.subscribe((state, previous) => {
  if (state.theme !== previous.theme) applyTheme(state.theme);
});
