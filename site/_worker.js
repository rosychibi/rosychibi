/*
 * Penerima form order Rosy Chibi (Cloudflare Pages, mode _worker.js).
 * - POST /api/order       : simpan order + gambar referensi ke KV (ORDERS), lalu kabari Rosy.
 * - GET  /api/ref/<id>/<n>?k=<kunci> : tampilkan gambar referensi (hanya dengan kunci rahasia per order).
 * Semua alamat lain diteruskan ke file web biasa (_routes.json membatasi fungsi ini ke /api/*).
 *
 * Pengaturan di dashboard Cloudflare Pages (Settings):
 *   Binding KV  : ORDERS -> rosychibi-orders
 *   Variabel    : ORDER_EMAIL (alamat email Rosy, untuk notifikasi email)
 *   Rahasia     : RESEND_API_KEY (email lewat Resend) dan/atau DISCORD_WEBHOOK_URL (pesan ke channel Discord)
 * Tidak ada kunci rahasia yang ditulis di file ini.
 */

const MAX_FILES = 5;
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const MAX_BODY_BYTES = 30 * 1024 * 1024;
const KEEP_SECONDS = 60 * 60 * 24 * 180; // simpan 180 hari
const RATE_LIMIT = 5; // order per jam per alamat IP

const PACKAGES = {
  'emotes-basic': ['Emotes Basic: 1 static emote', 5],
  'emotes-standard': ['Emotes Standard: 5 static + 1 animated emote', 35],
  'emotes-premium': ['Emotes Premium: 10 static + 2 animated emotes + a free panel', 80],
  'animated-basic': ['Animated Basic: 1 animated emote', 20],
  'animated-standard': ['Animated Standard: 5 animated emotes', 100],
  'animated-premium': ['Animated Premium: 10 animated emotes + 1 free', 200],
  'chibi-basic': ['Chibi Basic: half body, PNG', 10],
  'chibi-standard': ['Chibi Standard: full body, PNG + PSD', 25],
  'chibi-premium': ['Chibi Premium: couple + 1 free full body, PSD', 70],
  'anime-basic': ['Anime Basic: bust up', 15],
  'anime-standard': ['Anime Standard: half body', 30],
  'anime-premium': ['Anime Premium: full body + free simple background', 55],
  'sheet-basic': ['Character Sheet Basic: 1 view', 40],
  'sheet-standard': ['Character Sheet Standard: 2 views + 2 headshots', 90],
  'sheet-premium': ['Character Sheet Premium: 3 views + 3 headshots', 120],
};

const MAX_TOTAL_BYTES = 25 * 1024 * 1024;

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Cache-Control': 'no-store',
  'X-Frame-Options': 'DENY',
  'X-Robots-Tag': 'noindex, nofollow',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
};

/* bandingkan kunci tanpa bocor lewat lama waktu */
const sameKey = (a, b) => {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
};

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...SECURITY_HEADERS },
  });

const text = (v, max) => String(v ?? '').replace(/\u0000/g, '').trim().slice(0, max);

const randomId = (bytes) => {
  const a = new Uint8Array(bytes);
  crypto.getRandomValues(a);
  return [...a].map((b) => b.toString(16).padStart(2, '0')).join('');
};

const sha256 = async (s) => {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('');
};

/* jenis gambar dibaca dari isi file, bukan dari nama atau label browser */
const sniff = (u8) => {
  if (u8[0] === 0xff && u8[1] === 0xd8 && u8[2] === 0xff) return 'image/jpeg';
  if (u8[0] === 0x89 && u8[1] === 0x50 && u8[2] === 0x4e && u8[3] === 0x47) return 'image/png';
  if (u8[0] === 0x47 && u8[1] === 0x49 && u8[2] === 0x46 && u8[3] === 0x38) return 'image/gif';
  if (u8[0] === 0x52 && u8[1] === 0x49 && u8[2] === 0x46 && u8[3] === 0x46 &&
      u8[8] === 0x57 && u8[9] === 0x45 && u8[10] === 0x42 && u8[11] === 0x50) return 'image/webp';
  return null;
};

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

async function handleOrder(request, env) {
  const url = new URL(request.url);
  const origin = request.headers.get('Origin');
  if (origin !== url.origin) return json({ ok: false, error: 'Wrong origin.' }, 403);
  const ctype = request.headers.get('Content-Type') || '';
  if (!ctype.startsWith('multipart/form-data')) return json({ ok: false, error: 'Wrong form type.' }, 415);
  if (!request.headers.get('Content-Length')) return json({ ok: false, error: 'Missing size.' }, 411);
  const len = Number(request.headers.get('Content-Length') || 0);
  if (len > MAX_BODY_BYTES) return json({ ok: false, error: 'Files are too large. Please keep each image under 5 MB.' }, 413);
  if (!env.ORDERS) return json({ ok: false, error: 'Order storage is not set up yet.' }, 503);

  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const rateKey = 'rate:' + (await sha256(ip + new Date().toISOString().slice(0, 13)));
  const used = Number((await env.ORDERS.get(rateKey)) || 0);
  if (used >= RATE_LIMIT) return json({ ok: false, error: 'Too many requests. Please try again in an hour or message me on Instagram.' }, 429);

  let form;
  try { form = await request.formData(); } catch { return json({ ok: false, error: 'Could not read the form.' }, 400); }

  if (text(form.get('_gotcha'), 200)) return json({ ok: true, id: 'ok' }); // jebakan spam: pura-pura berhasil

  const code = text(form.get('package_code'), 40);
  const pkg = PACKAGES[code];
  const order = {
    package_code: code,
    package: pkg ? pkg[0] : '',
    starting_total_usd: pkg ? pkg[1] : null,
    name: text(form.get('name'), 100),
    contact: text(form.get('contact'), 150),
    character: text(form.get('character'), 3000),
    expressions: text(form.get('expressions'), 2000),
    reference_link: text(form.get('reference'), 500),
    deadline: text(form.get('deadline'), 20),
    agreed_tos: form.get('agree_tos') ? true : false,
  };
  if (!pkg || !order.name || !order.contact || !order.character || !order.agreed_tos) {
    return json({ ok: false, error: 'Please fill in the package, your name, contact and character, and agree to the Terms of Service.' }, 400);
  }
  if (order.reference_link && !/^https?:\/\//i.test(order.reference_link)) order.reference_link = '';
  if (order.deadline && !/^\d{4}-\d{2}-\d{2}$/.test(order.deadline)) order.deadline = '';

  const files = form.getAll('reference_files').filter((f) => f && typeof f === 'object' && f.size > 0);
  if (files.length > MAX_FILES) return json({ ok: false, error: `Please attach ${MAX_FILES} images or fewer.` }, 400);
  if (files.reduce((t, f) => t + f.size, 0) > MAX_TOTAL_BYTES) return json({ ok: false, error: 'Files are too large. Please keep each image under 5 MB.' }, 413);

  const id = new Date().toISOString().slice(0, 10).replace(/-/g, '') + '-' + randomId(4);
  const key = randomId(16);
  const refs = [];
  for (const [i, f] of files.entries()) {
    if (f.size > MAX_FILE_BYTES) return json({ ok: false, error: `${text(f.name, 80)} is larger than 5 MB.` }, 400);
    const buf = await f.arrayBuffer();
    const type = sniff(new Uint8Array(buf.slice(0, 12)));
    if (!type) return json({ ok: false, error: `${text(f.name, 80)} is not a JPG, PNG, WebP or GIF image.` }, 400);
    await env.ORDERS.put(`file:${id}:${i + 1}`, buf, { expirationTtl: KEEP_SECONDS, metadata: { type, name: text(f.name, 120) } });
    refs.push({ name: text(f.name, 120), type, size: f.size, url: `${url.origin}/api/ref/${id}/${i + 1}?k=${key}` });
  }

  const record = { id, received_at: new Date().toISOString(), ...order, references: refs };
  await env.ORDERS.put(`order:${id}`, JSON.stringify(record, null, 2), { expirationTtl: KEEP_SECONDS, metadata: { name: order.name, package: order.package } });
  await env.ORDERS.put(`key:${id}`, key, { expirationTtl: KEEP_SECONDS });
  await env.ORDERS.put(rateKey, String(used + 1), { expirationTtl: 3700 });

  const notified = await notify(env, record).catch(() => false);
  return json({ ok: true, id, notified });
}

async function notify(env, r) {
  const lines = [
    `New order request ${r.id}`,
    `Package: ${r.package} (from $${r.starting_total_usd})`,
    `Name: ${r.name}`,
    `Contact: ${r.contact}`,
    `Deadline: ${r.deadline || 'flexible'}`,
    `Character: ${r.character}`,
    r.expressions ? `Expressions or poses: ${r.expressions}` : '',
    r.reference_link ? `Reference link: ${r.reference_link}` : '',
    ...r.references.map((f, i) => `Reference image ${i + 1}: ${f.url}`),
  ].filter(Boolean);
  let sent = false;

  if (env.RESEND_API_KEY && env.ORDER_EMAIL) {
    const html = `<h2>New order request ${esc(r.id)}</h2><table cellpadding="6">` +
      [['Package', `${r.package} (from $${r.starting_total_usd})`], ['Name', r.name], ['Contact', r.contact], ['Deadline', r.deadline || 'flexible'],
       ['Character', r.character], ['Expressions or poses', r.expressions], ['Reference link', r.reference_link]]
        .filter(([, v]) => v).map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v).replace(/\n/g, '<br>')}</td></tr>`).join('') +
      `</table>` + (r.references.length ? '<p><b>Reference images</b></p>' + r.references.map((f, i) => `<p><a href="${esc(f.url)}">${esc(f.name || 'Image ' + (i + 1))}</a></p>`).join('') : '') +
      '<p>Reply to the client to confirm the order before they pay.</p>';
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: env.ORDER_FROM || 'Rosy Chibi Orders <onboarding@resend.dev>', to: [env.ORDER_EMAIL], subject: `New order: ${r.package} from ${r.name}`, html, text: lines.join('\n') }),
    });
    sent = sent || res.ok;
  }

  if (env.DISCORD_WEBHOOK_URL) {
    const content = lines.join('\n').slice(0, 1900);
    const res = await fetch(env.DISCORD_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'Rosy Chibi Orders', content, allowed_mentions: { parse: [] } }),
    });
    sent = sent || res.ok;
  }
  return sent;
}

async function handleRef(url, env, id, n) {
  if (!env.ORDERS) return new Response('Not found', { status: 404 });
  const k = url.searchParams.get('k') || '';
  const key = await env.ORDERS.get(`key:${id}`);
  if (!key || !sameKey(k, key)) return new Response('Not found', { status: 404, headers: SECURITY_HEADERS });
  const { value, metadata } = await env.ORDERS.getWithMetadata(`file:${id}:${n}`, { type: 'arrayBuffer' });
  if (!value) return new Response('Not found', { status: 404, headers: SECURITY_HEADERS });
  return new Response(value, {
    headers: {
      'Content-Type': metadata?.type || 'application/octet-stream',
      'Content-Disposition': 'inline',
      ...SECURITY_HEADERS,
      'Content-Security-Policy': "default-src 'none'; img-src 'self'; frame-ancestors 'none'",
      'Cache-Control': 'private, max-age=3600',
    },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/order') {
      if (request.method !== 'POST') return json({ ok: false, error: 'Use POST.' }, 405);
      try { return await handleOrder(request, env); } catch { return json({ ok: false, error: 'Something went wrong. Please try again.' }, 500); }
    }
    const m = url.pathname.match(/^\/api\/ref\/(\d{8}-[0-9a-f]{8})\/([1-5])$/);
    if (m && request.method === 'GET') return handleRef(url, env, m[1], m[2]);
    if (url.pathname.startsWith('/api/')) return json({ ok: false, error: 'Not found.' }, 404);
    return env.ASSETS.fetch(request);
  },
};
