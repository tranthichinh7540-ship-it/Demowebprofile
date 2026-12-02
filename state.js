import { put, head } from '@vercel/blob';
import { timingSafeEqual } from 'node:crypto';

const PATH = 'profile/state.json';

function okPw(given) {
  const real = String(process.env.ADMIN_PASSWORD || '');
  const a = Buffer.from(String(given || ''));
  const b = Buffer.from(real);
  return real.length > 0 && a.length === b.length && timingSafeEqual(a, b);
}

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      let meta;
      try { meta = await head(PATH); } catch (e) { res.status(404).json({ error: 'none' }); return; }
      const r = await fetch(meta.url + '?t=' + Date.now(), { cache: 'no-store' });
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Cache-Control', 'public, s-maxage=5, stale-while-revalidate=30');
      res.status(200).send(await r.text());
      return;
    }
    if (req.method === 'POST') {
      if (!okPw(req.headers['x-admin-password'])) { res.status(401).json({ error: 'unauthorized' }); return; }
      const body = req.body || {};
      if (body.action === 'verify') { res.status(200).json({ ok: true }); return; }
      if (body.action === 'save') {
        const s = body.state;
        if (!s || typeof s !== 'object' || s.v !== 1) { res.status(400).json({ error: 'bad state' }); return; }
        const json = JSON.stringify(s);
        if (json.length > 200000) { res.status(413).json({ error: 'too large' }); return; }
        await put(PATH, json, { access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json', cacheControlMaxAge: 60 });
        res.status(200).json({ ok: true });
        return;
      }
      res.status(400).json({ error: 'bad action' });
      return;
    }
    res.status(405).end();
  } catch (e) {
    res.status(500).json({ error: 'server' });
  }
}
