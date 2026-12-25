import { readImage } from '@/server/storage';

/** Sert les images du bucket privé. Leur nom change à chaque envoi : elles se gardent en cache un an. */
export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const image = await readImage((await params).name);
  if (!image) return new Response('Image introuvable', { status: 404 });
  return new Response(new Uint8Array(image), {
    headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
}
