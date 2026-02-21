import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json({ message: 'Password reset flow should send email token via provider.' });
}
