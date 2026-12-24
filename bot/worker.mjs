const appOrigin = 'https://aakonstantinov33.github.io';
const encoder = new TextEncoder();
const maxRequestBytes = 512 * 1024;
const maxAgeSeconds = 12 * 60 * 60;

class InvalidSession extends Error {}

async function telegramUser(initData, token) {
  if (typeof initData !== 'string' || initData.length > 8192) throw new InvalidSession();
  const fields = new URLSearchParams(initData);
  const keys = [...fields.keys()];
  const hash = fields.get('hash') || '';
  if (new Set(keys).size !== keys.length || !/^[0-9a-f]{64}$/.test(hash)) throw new InvalidSession();

  fields.delete('hash');
  fields.sort();
  const check = [...fields].map(([key, value]) => key + '=' + value).join('\n');
  const algorithm = { name: 'HMAC', hash: 'SHA-256' };
  const derivation = await crypto.subtle.importKey('raw', encoder.encode('WebAppData'), algorithm, false, ['sign']);
  const secret = await crypto.subtle.sign('HMAC', derivation, encoder.encode(token));
  const key = await crypto.subtle.importKey('raw', secret, algorithm, false, ['verify']);
  const signature = Uint8Array.from(hash.match(/../g), byte => parseInt(byte, 16));
  if (!await crypto.subtle.verify('HMAC', key, signature, encoder.encode(check))) throw new InvalidSession();

  const authDate = Number(fields.get('auth_date'));
  const age = Math.floor(Date.now() / 1000) - authDate;
  if (!Number.isSafeInteger(authDate) || age < -60 || age > maxAgeSeconds) throw new InvalidSession();
  let user;
  try {
    user = JSON.parse(fields.get('user'));
  } catch {
    throw new InvalidSession();
  }
  if (!Number.isSafeInteger(user?.id) || user.id <= 0 || user.is_bot) throw new InvalidSession();
  return user.id;
}

async function body(request) {
  if (!request.body || Number(request.headers.get('content-length')) > maxRequestBytes) {
    throw new RangeError();
  }
  const reader = request.body.getReader();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let size = 0;
  let json = '';
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) return JSON.parse(json + decoder.decode());
      size += value.byteLength;
      if (size > maxRequestBytes) {
        await reader.cancel();
        throw new RangeError();
      }
      json += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}

async function deliver(token, user, text) {
  const long = text.length > 4096;
  const method = long ? 'sendDocument' : 'sendMessage';
  const form = new FormData();
  form.set('chat_id', String(user));
  if (long) {
    form.set('document', new Blob([text], { type: 'text/plain;charset=utf-8' }), 'AlpaKarta-izbrannoe.txt');
    form.set('caption', 'Избранное в АльпаКарте');
  } else {
    form.set('text', text);
    form.set('link_preview_options', JSON.stringify({ is_disabled: true }));
  }
  const response = await fetch('https://api.telegram.org/bot' + token + '/' + method, {
    method: 'POST',
    body: form,
    redirect: 'error',
    signal: AbortSignal.timeout(10000),
  });
  const result = await response.json();
  if (response.ok && result.ok) return 'sent';
  if (result.error_code === 403 || (result.error_code === 400 && result.description?.includes('chat not found'))) {
    return 'chat_unavailable';
  }
  return 'delivery_failed';
}

export default {
  async fetch(request, env) {
    const headers = { 'Cache-Control': 'no-store', 'Content-Type': 'application/json' };
    const respond = (status, data) => new Response(JSON.stringify(data), { status, headers });

    if (new URL(request.url).pathname !== '/favorites') return respond(404, { error: 'not_found' });
    if (request.headers.get('origin') !== appOrigin) return respond(403, { error: 'origin_not_allowed' });
    headers['Access-Control-Allow-Origin'] = appOrigin;
    headers['Vary'] = 'Origin';
    if (request.method === 'OPTIONS') {
      headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
      headers['Access-Control-Allow-Headers'] = 'Content-Type';
      return new Response(null, { status: 204, headers });
    }
    if (request.method !== 'POST') return respond(405, { error: 'method_not_allowed' });
    if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
      return respond(415, { error: 'expected_json' });
    }
    const token = env.ALPAMAP_BOT_TOKEN;
    if (typeof token !== 'string' || !/^\d+:[A-Za-z0-9_-]+$/.test(token)) {
      return respond(503, { error: 'not_configured' });
    }
    let input;
    try {
      input = await body(request);
    } catch (error) {
      return respond(error instanceof RangeError ? 413 : 400, { error: 'invalid_request' });
    }
    const text = typeof input?.text === 'string' ? input.text.trim() : '';
    if (!text) return respond(400, { error: 'empty_favorites' });

    try {
      const user = await telegramUser(input.initData, token);
      const result = await deliver(token, user, text);
      if (result === 'sent') return respond(200, { ok: true });
      return respond(result === 'chat_unavailable' ? 409 : 502, { error: result });
    } catch (error) {
      if (error instanceof InvalidSession) return respond(401, { error: 'session_expired' });
      return respond(502, { error: 'delivery_unconfirmed' });
    }
  },
};
