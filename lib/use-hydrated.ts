import { useSyncExternalStore } from "react";

interface Persisted {
  persist: {
    onFinishHydration: (fn: () => void) => () => void;
    hasHydrated: () => boolean;
  };
}

export function useHydrated(store: Persisted) {
  return useSyncExternalStore(
    (callback) => store.persist.onFinishHydration(callback),
    () => store.persist.hasHydrated(),
    () => false
  );
}