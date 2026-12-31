import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useUiStore } from './ui';

const initialState = useUiStore.getState();

describe('useUiStore', () => {
  beforeEach(() => {
    useUiStore.setState(initialState, true);
    document.body.innerHTML = '';
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('starts on the light theme with the home section selected', () => {
    expect(useUiStore.getState().theme).toBe('light');
    expect(useUiStore.getState().activeSection).toBe('home');
    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('toggles the theme, applies it to <html> and remembers it', () => {
    useUiStore.getState().toggleTheme();
    expect(useUiStore.getState().theme).toBe('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('userLastPreferedTheme')).toBe('dark');

    useUiStore.getState().toggleTheme();
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem('userLastPreferedTheme')).toBe('light');
  });

  it('highlights a section and scrolls it into view', () => {
    const section = document.createElement('div');
    section.id = 'work';
    const scrollIntoView = vi.fn();
    section.scrollIntoView = scrollIntoView;
    document.body.append(section);

    useUiStore.getState().goToSection('work', { highlight: true });

    expect(useUiStore.getState().activeSection).toBe('work');
    expect(scrollIntoView).toHaveBeenCalledWith({ block: 'center', behavior: 'smooth' });
  });

  it('clears the highlight when asked not to highlight', () => {
    useUiStore.getState().goToSection('contact', { highlight: false });
    expect(useUiStore.getState().activeSection).toBeNull();
  });
});
