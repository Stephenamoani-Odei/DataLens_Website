import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Contact from '../site/sections/Contact.jsx';

vi.mock('../site/components/Section.jsx', () => ({ default: ({ children }: { children: React.ReactNode }) => <section>{children}</section> }));
vi.mock('../site/components/A.jsx', () => ({ default: ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href}>{children}</a> }));
afterEach(cleanup);

describe('Contact form recovery', () => {
  it('keeps the same focused field while correcting a validation error', async () => {
    render(<Contact />);
    fireEvent.click(screen.getByRole('button', { name: 'Submit Enquiry' }));
    await screen.findByText('Please enter your name.');
    const field = screen.getByLabelText('Full name *');
    field.focus();
    fireEvent.change(field, { target: { value: 'Alex Tester' } });
    await waitFor(() => expect(screen.queryByText('Please enter your name.')).not.toBeInTheDocument());
    expect(screen.getByLabelText('Full name *')).toBe(field);
    expect(field).toHaveFocus();
    expect(field).toHaveValue('Alex Tester');
  });
});