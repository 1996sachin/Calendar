const store = new Map();

export function getCache(key) {
  const item = store.get(key);
  if (!item || item.expiresAt < Date.now()) {
    store.delete(key);
    return null;
  }
  return item.value;
}

export function setCache(key, value, ttlMs = 15 * 60 * 1000) {
  store.set(key, { value, expiresAt: Date.now() + ttlMs });
  return value;
}
