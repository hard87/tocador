// Cloudflare Worker: intermediário do Tocador para o AcoustID.
// A chave fica guardada como segredo (ACOUSTID_KEY) no painel da Cloudflare, nunca no site.
const ORIGENS = ['https://tocador.officina404.com.br', 'http://localhost:8080', 'http://127.0.0.1:8080'];

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const ok = ORIGENS.includes(origin);
    const cors = {
      'Access-Control-Allow-Origin': ok ? origin : ORIGENS[0],
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Vary': 'Origin',
    };
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (!ok) return new Response('origem não permitida', { status: 403, headers: cors });
    if (req.method !== 'POST') return new Response('use POST', { status: 405, headers: cors });

    let body;
    try { body = await req.json(); } catch { return new Response('json inválido', { status: 400, headers: cors }); }
    const fp = String(body.fingerprint || ''), dur = Math.round(+body.duration || 0);
    if (!fp || fp.length > 20000 || !dur || dur > 7200) return new Response('dados inválidos', { status: 400, headers: cors });

    const form = new URLSearchParams({
      client: env.ACOUSTID_KEY, format: 'json', meta: 'recordings releasegroups compress',
      duration: String(dur), fingerprint: fp,
    });
    const r = await fetch('https://api.acoustid.org/v2/lookup', { method: 'POST', body: form });
    return new Response(await r.text(), { status: r.status, headers: { ...cors, 'Content-Type': 'application/json' } });
  },
};
