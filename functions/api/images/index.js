// GET  /api/images        -> Liste aller veröffentlichten Bilder
// POST /api/images?title= -> neues Bild (PNG/JPEG/WebP, max 5 MB), gespeichert in Cloudflare KV
const MAX = 5 * 1024 * 1024;
const EXT = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' };

export async function onRequestGet({ env }) {
  const list = await env.IMAGES.list({ limit: 1000 });
  const items = list.keys
    .map(k => ({ key: k.name, title: k.metadata?.title || 'Ohne Titel', uploaded: k.metadata?.uploaded }))
    .sort((a, b) => (b.uploaded || '').localeCompare(a.uploaded || ''));
  return Response.json(items, { headers: { 'Cache-Control': 'no-store' } });
}

export async function onRequestPost({ request, env }) {
  const type = (request.headers.get('Content-Type') || '').split(';')[0];
  const ext = EXT[type];
  if (!ext) return new Response('Nur PNG, JPEG oder WebP erlaubt.', { status: 415 });
  const body = await request.arrayBuffer();
  if (body.byteLength === 0 || body.byteLength > MAX)
    return new Response('Bild leer oder größer als 5 MB.', { status: 413 });
  const title = (new URL(request.url).searchParams.get('title') || 'Ohne Titel').slice(0, 60);
  const key = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
  await env.IMAGES.put(key, body, { metadata: { title, type, uploaded: new Date().toISOString() } });
  return Response.json({ key, title }, { status: 201 });
}
