import NodeCache from 'node-cache';
declare const cache: NodeCache;
export declare const cacheGet: <T>(key: string) => T | undefined;
export declare const cacheSet: <T>(key: string, val: T, ttl?: number) => boolean;
export declare const cacheDel: (key: string) => number;
export declare const cacheFlush: () => void;
export default cache;
