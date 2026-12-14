"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "./api";

/**
 * Load JSON from the API and reload on demand. The state updates happen in
 * promise callbacks (the "subscribe" pattern React recommends), and a stale
 * response is ignored if the component re-renders or unmounts first.
 */
export function useApiData<T>(path: string) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let ignore = false;
    api<T>(path)
      .then((result) => {
        if (!ignore) {
          setData(result);
          setError(null);
        }
      })
      .catch((e: unknown) => {
        if (!ignore) setError(e instanceof Error ? e.message : "Could not load");
      });
    return () => {
      ignore = true;
    };
  }, [path, version]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);
  return { data, error, reload };
}
