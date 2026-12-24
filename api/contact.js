// Vercel Node function. The browser never chooses the destination.
const origin = 'https://vanjarapurajesh-portfolio.vercel.app';
const limits = { name: 100, email: 254, subject: 150, message: 5000 };
export default async function contact(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const fail = status => res.status(status).json({ accepted: false });
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return fail(405);
  }
  if (req.headers.origin !== origin) return fail(403);
  if (!/^application\/json(?:;|$)/i.test(req.headers['content-type'] || '')) return fail(415);
  if (Number(req.headers['content-length']) > 32768) return fail(413);
  let body;
  try { body = req.body; } catch { return fail(400); }
  if (!body || body.website) return fail(400);
  for (const [key, max] of Object.entries(limits)) {
    if (typeof body[key] !== 'string' || !body[key].trim() || body[key].length > max) return fail(400);
  }
  const { name, email, subject, message } = body;
  if ([name,email,subject].some(value => /[\x00-\x1f\x7f]/.test(value)) ||
    !/^[^\s@<>;,]+@[^\s@<>;,]+\.[^\s@<>;,]+$/.test(email.trim())) return fail(400);

  const recipient = process.env.FORMSUBMIT_EMAIL?.trim() || 'rajeshvanjarapu5@gmail.com';
  if (!/^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(recipient)) return fail(503);
  try {
    const response = await fetch('https://formsubmit.co/ajax/' + recipient, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', Origin: origin, Referer: origin + '/' },
      redirect: 'error',
      signal: AbortSignal.timeout(12000),
      body: JSON.stringify({
        name: name.trim(), email: email.trim(), message: message.trim(),
        _subject: 'Portfolio Contact: ' + subject.trim(), _url: origin + '/'
      })
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || ![true,'true'].includes(result?.success)) {
      const reason = /activat/i.test(result?.message || '') ? 'activation' : 'rejected';
      console.warn('Contact provider', response.status, reason);
      return fail(response.status === 429 ? 429 : 502);
    }
    return res.status(200).json({ accepted: true });
  } catch (error) {
    console.warn('Contact provider unavailable', error.name);
    return fail(error.name === 'TimeoutError' ? 504 : 502);
  }
}
