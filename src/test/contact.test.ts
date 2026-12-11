import { afterEach, describe, expect, it, vi } from 'vitest';
import { emailHref, sendEnquiry } from '../site/lib/contact.js';

afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers(); });

describe('Contact navigation', () => {
  it('opens email', () => {
    expect(emailHref('info@datalens.tech')).toBe('mailto:info@datalens.tech');
  });
});

describe('Enquiry delivery', () => {
  const enquiry = { name: 'Alex Tester', email: 'alex@example.com', message: 'Please tell me about BizDesk.', website: '' };
  it('posts enquiry data without the honeypot', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal('fetch', fetchMock);
    await sendEnquiry('https://forms.example.com/enquiry', enquiry);
    expect(fetchMock).toHaveBeenCalledWith('https://forms.example.com/enquiry', expect.objectContaining({
      method: 'POST', body: JSON.stringify({ name: enquiry.name, email: enquiry.email, message: enquiry.message }),
    }));
  });
  it('does not report success for a rejected request', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }));
    await expect(sendEnquiry('https://forms.example.com/enquiry', enquiry)).rejects.toThrow();
  });
  it('does not pretend to send when a provider is missing', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    await expect(sendEnquiry('', enquiry)).rejects.toThrow();
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it('aborts a stalled request so the form can be retried', async () => {
    vi.useFakeTimers();
    vi.stubGlobal('fetch', vi.fn((_url: string, options: RequestInit) => new Promise((_resolve, reject) => {
      options.signal?.addEventListener('abort', () => reject(new Error('Aborted')));
    })));
    const result = expect(sendEnquiry('https://forms.example.com/enquiry', enquiry)).rejects.toThrow('Aborted');
    await vi.advanceTimersByTimeAsync(15000);
    await result;
  });
});