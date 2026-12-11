import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Testimonials from '../site/sections/Testimonials.jsx';

vi.mock('../site/components/Section.jsx', () => ({ default: ({ children }: { children: React.ReactNode }) => <section>{children}</section> }));

afterEach(cleanup);

const personas = [
  'Ama Mensah, Operations Manager at Swift Haul Logistics',
  'Kwame Boateng, Founder at Glow Studio',
  'Efua Asante, Finance Lead at Prime Distributors',
];

describe('Testimonial persona portraits', () => {
  it('shows each persona portrait on their own card', () => {
    render(<Testimonials />);
    personas.forEach((alt) => {
      const img = screen.getByAltText(alt);
      expect(img).toBeInTheDocument();
      expect(img.getAttribute('src')).toContain('persona');
    });
  });
});
