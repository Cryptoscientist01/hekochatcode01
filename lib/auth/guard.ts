import { NextRequest } from 'next/server';
import { verifyAccessToken } from './jwt';

export async function requireAuth(req: NextRequest): Promise<{ userId: string; role: string }> {
  const header = req.headers.get('authorization');
  if (!header?.startsWith('Bearer ')) throw new Error('Unauthorized');
  const payload = await verifyAccessToken(header.replace('Bearer ', ''));
  return { userId: payload.sub as string, role: payload.role as string };
}
