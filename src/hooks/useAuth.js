import { useCallback, useEffect, useState } from "react";
import { login } from "../api";

export function useAuth() {
  const [token, setToken] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    chrome.storage.local.get("token").then(({ token }) => {
      setToken(token || null);
      setReady(true);
    });
  }, []);

  const signIn = useCallback(async (username, password) => {
    const t = await login(username, password);
    await chrome.storage.local.set({ token: t });
    setToken(t);
  }, []);

  const signOut = useCallback(async () => {
    await chrome.storage.local.remove("token");
    setToken(null);
  }, []);

  return { token, ready, signIn, signOut };
}