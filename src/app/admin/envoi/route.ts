import { getUser } from '@/server/auth';
import { saveImage } from '@/server/storage';

const MAX_BYTES = 4_000_000;
const fail = (message: string, status: number) => Response.json({ message }, { status });

/** Reçoit une photo déjà réduite par le navigateur (`ImageField`). */
export async function POST(request: Request) {
  if (!(await getUser())) return fail('Votre session est terminée. Reconnectez-vous.', 401);
  if (Number(request.headers.get('content-length') ?? Infinity) > MAX_BYTES) return fail('Photo trop lourde.', 413);

  const file = Buffer.from(await request.arrayBuffer());
  if (file.length > MAX_BYTES) return fail('Photo trop lourde.', 413);
  try {
    return Response.json({ path: await saveImage(file) });
  } catch (error) {
    console.error('Photo non enregistrée :', error);
    return fail('Cette photo n’a pas pu être enregistrée. Essayez-en une autre.', 400);
  }
}
