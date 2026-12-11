import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import HeroBackground from '../site/components/HeroBackground.jsx';

afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals(); });

function setup(reduced = false) {
  vi.useFakeTimers();
  vi.stubGlobal('matchMedia', () => ({ matches: reduced, addEventListener: vi.fn(), removeEventListener: vi.fn() }));
  const view = render(<HeroBackground />);
  view.container.querySelectorAll('img').forEach((image) => fireEvent.load(image));
  return () => Number(view.container.querySelector('[data-active="true"]')?.getAttribute('data-hero-slide'));
}

describe('hero background rotation', () => {
  it('cycles through all four loaded images and loops to the first', () => {
    const active = setup();
    expect(active()).toBe(0);
    for (const expected of [1, 2, 3, 0]) {
      act(() => vi.advanceTimersByTime(6000));
      expect(active()).toBe(expected);
    }
  });
  it('stops rotation when paused and resumes when played', () => {
    const active = setup();
    fireEvent.click(screen.getByRole('button', { name: 'Pause background slideshow' }));
    act(() => vi.advanceTimersByTime(12000));
    expect(active()).toBe(0);
    fireEvent.click(screen.getByRole('button', { name: 'Play background slideshow' }));
    act(() => vi.advanceTimersByTime(6000));
    expect(active()).toBe(1);
  });
  it('does not auto-rotate with reduced motion', () => {
    const active = setup(true);
    act(() => vi.advanceTimersByTime(24000));
    expect(active()).toBe(0);
  });
});