/** Estado guardado no navegador, compatível com useSyncExternalStore (e com renderização no servidor). */
export function createPersistentStore<T>(key: string, fallback: T, parse: (raw: unknown) => T, area: "local" | "session" = "local") {
  let cache: T | undefined;
  const listeners = new Set<() => void>();
  const storage = () => (area === "local" ? window.localStorage : window.sessionStorage);

  const read = (): T => {
    try {
      const raw = storage().getItem(key);
      return raw ? parse(JSON.parse(raw)) : fallback;
    } catch {
      return fallback;
    }
  };

  const get = () => (cache === undefined ? (cache = read()) : cache);

  return {
    get,
    getServer: () => fallback,
    set(next: T) {
      cache = next;
      try {
        storage().setItem(key, JSON.stringify(next));
      } catch {
        /* navegação privada: o estado vale só nesta aba */
      }
      listeners.forEach((l) => l());
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      const onStorage = (e: StorageEvent) => {
        if (e.key !== key) return;
        cache = undefined;
        listener();
      };
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", onStorage);
      };
    },
  };
}
