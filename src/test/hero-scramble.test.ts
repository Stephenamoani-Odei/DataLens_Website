import { describe, expect, it, vi } from 'vitest';
import { replayScrambleOnScroll } from '../site/sections/Hero.jsx';

describe('headline scramble scroll replay', () => {
  it('restarts a completed scramble on each scroll while the headline is visible', () => {
    const restart = vi.fn();
    const trigger = { isActive: true, animation: { progress: () => 1, restart } };
    replayScrambleOnScroll(trigger);
    expect(restart).toHaveBeenCalledTimes(1);
    replayScrambleOnScroll(trigger);
    expect(restart).toHaveBeenCalledTimes(2);
  });

  it('lets an active scramble finish instead of resetting it on every scroll', () => {
    const restart = vi.fn();
    replayScrambleOnScroll({ isActive: true, animation: { progress: () => 0.5, restart } });
    expect(restart).not.toHaveBeenCalled();
  });

  it('does not restart when the headline is outside its visible range', () => {
    const restart = vi.fn();
    replayScrambleOnScroll({ isActive: false, animation: { progress: () => 1, restart } });
    expect(restart).not.toHaveBeenCalled();
  });
});