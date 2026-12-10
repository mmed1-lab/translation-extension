import { useCallback, useEffect, useRef, useState } from "react";
import { translate as apiTranslate } from "../api";

export function useTranslator(token, onUnauthorized) {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [queued, setQueued] = useState(null); // text waiting for login
  const requestId = useRef(0);

  const run = useCallback(
    async (value) => {
      const id = ++requestId.current;
      setLoading(true);
      setError("");
      try {
        const data = await apiTranslate(value, token);
        if (id === requestId.current) setResult(data);
      } catch (e) {
        if (id !== requestId.current) return;
        if (e.message === "UNAUTHORIZED") {
          await onUnauthorized();
          setError("Session expired, please log in again.");
        } else {
          setError(e.message);
        }
      } finally {
        if (id === requestId.current) setLoading(false);
      }
    },
    [token, onUnauthorized]
  );

  const translate = useCallback(
    (value) => {
      if (!value?.trim()) return;
      if (token) run(value);
      else setQueued(value);
    },
    [token, run]
  );

  // Run the queued text as soon as we have a token
  useEffect(() => {
    if (token && queued) {
      run(queued);
      setQueued(null);
    }
  }, [token, queued, run]);

  const clear = useCallback(() => {
    requestId.current++;
    setResult("");
    setError("");
    setLoading(false);
    setQueued(null);
  }, []);

  return { result, loading, error, setError, hasQueued: !!queued, translate, clear };
}