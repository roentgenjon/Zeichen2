export async function onRequestGet({ params, env }) {
  const { value, metadata } = await env.IMAGES.getWithMetadata(params.key, 'arrayBuffer');
  if (!value) return new Response('Nicht gefunden', { status: 404 });
  return new Response(value, {
    headers: {
      'Content-Type': metadata?.type || 'application/octet-stream',
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
