import { useEffect, useRef, useState } from 'react';

export type Direction = 'up' | 'down';

/** Where the shown count is in its slide-out / slide-in animation. */
export type CountPhase = 'idle' | 'leave' | 'enter-from' | 'enter';

// Match the transition durations in TweetActions.module.css.
const LEAVE_MS = 75;
const ENTER_MS = 300;

interface Scheduled {
  timeouts: number[];
  frame: number | null;
}

function cancelScheduled(scheduled: Scheduled): void {
  scheduled.timeouts.forEach((id) => {
    window.clearTimeout(id);
  });
  if (scheduled.frame !== null) window.cancelAnimationFrame(scheduled.frame);
  scheduled.timeouts = [];
  scheduled.frame = null;
}

export interface ToggleCounter {
  active: boolean;
  /** The count on screen, which lags the real count while the old one slides out. */
  shownCount: number;
  direction: Direction;
  phase: CountPhase;
  toggle: () => void;
}

/**
 * A decorative count, like the original: random on load, +1 while toggled on.
 * Each change slides the old count out and the new one in (Vue's `<Transition mode="out-in">`).
 */
export function useToggleCounter(min: number, max: number): ToggleCounter {
  const [active, setActive] = useState(false);
  const [count, setCount] = useState(() => Math.floor(Math.random() * (max - min)) + min);
  const [shownCount, setShownCount] = useState(count);
  const [direction, setDirection] = useState<Direction>('up');
  const [phase, setPhase] = useState<CountPhase>('idle');
  const pending = useRef<Scheduled>({ timeouts: [], frame: null });

  useEffect(() => {
    const scheduled = pending;
    return () => {
      cancelScheduled(scheduled.current);
    };
  }, []);

  function toggle() {
    cancelScheduled(pending.current);
    const nextActive = !active;
    const nextCount = count + (nextActive ? 1 : -1);
    setActive(nextActive);
    setCount(nextCount);
    setDirection(nextActive ? 'up' : 'down');
    setPhase('leave');
    pending.current.timeouts.push(
      window.setTimeout(() => {
        setShownCount(nextCount);
        setPhase('enter-from');
        // Wait for the new count to paint at its start position before sliding it in.
        pending.current.frame = window.requestAnimationFrame(() => {
          pending.current.frame = window.requestAnimationFrame(() => {
            pending.current.frame = null;
            setPhase('enter');
          });
        });
        pending.current.timeouts.push(
          window.setTimeout(() => {
            setPhase('idle');
          }, ENTER_MS),
        );
      }, LEAVE_MS),
    );
  }

  return { active, shownCount, direction, phase, toggle };
}
