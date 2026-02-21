import { redis } from './redis';

export async function assertRateLimit(key: string, limit = 60, windowSec = 60) {
  const val = await redis.incr(key);
  if (val === 1) await redis.expire(key, windowSec);
  if (val > limit) throw new Error('Too many requests');
}
