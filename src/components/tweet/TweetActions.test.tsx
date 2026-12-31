import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { TweetActions } from './TweetActions';

const countOf = (label: string) => Number(screen.getByRole('button', { name: label }).textContent);

describe('TweetActions', () => {
  it('adds one to the like count and takes it back on a second click', async () => {
    const user = userEvent.setup();
    render(<TweetActions />);
    const like = screen.getByRole('button', { name: 'Like' });
    const initial = countOf('Like');

    await user.click(like);
    expect(like).toHaveAttribute('aria-pressed', 'true');
    await waitFor(() => {
      expect(countOf('Like')).toBe(initial + 1);
    });

    await user.click(like);
    expect(like).toHaveAttribute('aria-pressed', 'false');
    await waitFor(() => {
      expect(countOf('Like')).toBe(initial);
    });
  });

  it('starts every count inside its decorative range', () => {
    render(<TweetActions />);
    expect(countOf('Comment')).toBeGreaterThanOrEqual(50);
    expect(countOf('Comment')).toBeLessThan(100);
    expect(countOf('Retweet')).toBeGreaterThanOrEqual(100);
    expect(countOf('Retweet')).toBeLessThan(250);
    expect(countOf('Like')).toBeGreaterThanOrEqual(400);
    expect(countOf('Like')).toBeLessThan(500);
  });
});
