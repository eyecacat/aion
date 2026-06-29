import NodeCache from 'node-cache';

const cache = new NodeCache({ stdTTL: 300, checkperiod: 60 });

export const cacheGet = <T>(key: string): T | undefined => cache.get<T>(key);

export const cacheSet = <T>(key: string, val: T, ttl?: number): boolean =>
  cache.set(key, val, ttl || 300);

export const cacheDel = (key: string): number => cache.del(key);

export const cacheFlush = (): void => cache.flushAll();

export default cache;
