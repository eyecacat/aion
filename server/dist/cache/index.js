import NodeCache from 'node-cache';
const cache = new NodeCache({ stdTTL: 300, checkperiod: 60 });
export const cacheGet = (key) => cache.get(key);
export const cacheSet = (key, val, ttl) => cache.set(key, val, ttl || 300);
export const cacheDel = (key) => cache.del(key);
export const cacheFlush = () => cache.flushAll();
export default cache;
