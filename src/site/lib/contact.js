export const emailHref = email => `mailto:${email}`;

export async function sendEnquiry(url, data) {
  if (!url) throw new Error('Enquiry service is not configured yet. Please email us directly.');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const { website, ...payload } = data;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error('Unable to send enquiry.');
  } finally {
    clearTimeout(timer);
  }
}