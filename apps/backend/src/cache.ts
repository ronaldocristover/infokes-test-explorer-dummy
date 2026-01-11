import Redis from 'ioredis';
import { CACHE_TTL, CACHE_KEYS } from '@repo/constants';
import { redisConfig } from './config';

export const redis = new Redis(redisConfig.url, {
  maxRetriesPerRequest: redisConfig.maxRetriesPerRequest,
  retryStrategy: (times) => {
    const delay = Math.min(times * 50, 2000);
    return delay;
  },
  enableReadyCheck: redisConfig.enableReadyCheck,
  enableOfflineQueue: redisConfig.enableOfflineQueue,
});

redis.on('error', (err) => {
  console.error('[Redis] Connection error (cache will be disabled):', err.message);
});

redis.on('connect', () => {
  console.log('[Redis] Connected successfully');
});

export { CACHE_TTL, CACHE_KEYS };
