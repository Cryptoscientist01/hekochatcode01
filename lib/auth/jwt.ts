import { SignJWT, jwtVerify } from 'jose';

const jwtSecret = new TextEncoder().encode(process.env.JWT_SECRET);
const refreshSecret = new TextEncoder().encode(process.env.JWT_REFRESH_SECRET);

export const signAccessToken = async (payload: Record<string, string>) =>
  new SignJWT(payload).setProtectedHeader({ alg: 'HS256' }).setIssuedAt().setExpirationTime('15m').sign(jwtSecret);

export const signRefreshToken = async (payload: Record<string, string>) =>
  new SignJWT(payload).setProtectedHeader({ alg: 'HS256' }).setIssuedAt().setExpirationTime('7d').sign(refreshSecret);

export const verifyAccessToken = async (token: string) => (await jwtVerify(token, jwtSecret)).payload;
export const verifyRefreshToken = async (token: string) => (await jwtVerify(token, refreshSecret)).payload;
