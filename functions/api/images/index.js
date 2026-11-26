// GET  /api/images        -> Liste aller veröffentlichten Bilder
// POST /api/images?title= -> neues Bild (PNG/JPEG/WebP, max 5 MB)
const MAX = 5 * 1024 * 1024;
const EXT = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' };

export async function onRequestGet({ env }) {
  const list = await env.BUCKET.list({ limit: 500, include: ['customMetadata'] });
  const items = list.objects
    .map(o => ({ key: o.key, title: o.customMetadata?.title || 'Ohne Titel', uploaded: o.uploaded }))
    .sort((a, b) => new Date(b.uploaded) - new Date(a.uploaded));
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
  await env.BUCKET.put(key, body, { httpMetadata: { contentType: type }, customMetadata: { title } });
  return Response.json({ key, title }, { status: 201 });
}
