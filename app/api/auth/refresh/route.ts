import { NextRequest, NextResponse } from 'next/server';
import { verifyRefreshToken, signAccessToken } from '@/lib/auth/jwt';

export async function POST(req: NextRequest) {
  const { refreshToken } = await req.json();
  const payload = await verifyRefreshToken(refreshToken);
  const accessToken = await signAccessToken({ sub: payload.sub as string, role: (payload.role as string) || 'USER' });
  return NextResponse.json({ accessToken });
}
