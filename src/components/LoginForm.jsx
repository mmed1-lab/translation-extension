import { useState } from "react";

export default function LoginForm({ onSubmit, hasQueued, externalError }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await onSubmit(username, password);
      setPassword("");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const shownError = error || externalError;

  return (
    <form className="card" onSubmit={handleSubmit}>
      <label>
        Username
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoComplete="username"
          required
        />
      </label>
      <label>
        Password
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />
      </label>
      <button className="btn primary" type="submit" disabled={busy}>
        {busy ? "Signing in..." : "Log in"}
      </button>
      {hasQueued && <p className="hint">Your selected text will be translated after login.</p>}
      {shownError && <p className="error">{shownError}</p>}
    </form>
  );
}