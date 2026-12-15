export const prerender = false;

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MIN_FILL_MS = 2000;
const SOURCE_PAGE = '/heal-your-money-wound';

const hits = new Map<string, number[]>();

function json(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

function clientIp(request: Request) {
  const forwarded = request.headers.get('x-forwarded-for') ?? '';
  const first = forwarded.split(',')[0]?.trim();
  return first || request.headers.get('x-real-ip') || 'unknown';
}

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST({ request }: { request: Request }) {
  if (limited(clientIp(request))) {
    return json({ ok: false, error: 'rate_limit' }, 429);
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'invalid' }, 400);
  }

  const honeypot = String(body.company ?? '').trim();
  if (honeypot) {
    return json({ ok: true });
  }

  const name = String(body.name ?? '').trim();
  const email = String(body.email ?? '').trim();
  const socialHandle = String(body.socialHandle ?? '').trim();
  const consent = body.consent === true;
  const startedAt = Number(body.startedAt);

  if (!name || name.length > 80) return json({ ok: false, error: 'name' }, 400);
  if (!email || email.length > 200 || !isEmail(email)) return json({ ok: false, error: 'email' }, 400);
  if (socialHandle.length > 120) return json({ ok: false, error: 'social' }, 400);
  if (!consent) return json({ ok: false, error: 'consent' }, 400);
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
    return json({ ok: false, error: 'slow_down' }, 400);
  }

  const webhook = process.env.WEBINAR_SHEET_WEBHOOK_URL;
  const secret = process.env.WEBINAR_SHEET_SECRET;
  if (!webhook || !secret) {
    console.warn('WEBINAR_SHEET_WEBHOOK_URL or WEBINAR_SHEET_SECRET is not set. Registration accepted without forwarding.');
    return json({ ok: true });
  }

  const payload = {
    timestamp: new Date().toISOString(),
    name,
    email,
    socialHandle,
    consent: true,
    sourcePage: SOURCE_PAGE,
    secret,
  };

  try {
    const response = await fetch(webhook, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const text = await response.text();
    let forwarded: { ok?: boolean } = {};
    try {
      forwarded = JSON.parse(text);
    } catch {
      forwarded = {};
    }
    if (!response.ok || forwarded.ok === false) {
      console.warn('Webinar sheet webhook rejected the registration.');
      return json({ ok: false, error: 'unavailable' }, 502);
    }
  } catch (error) {
    console.warn('Webinar sheet webhook request failed.');
    return json({ ok: false, error: 'unavailable' }, 502);
  }

  return json({ ok: true });
}
