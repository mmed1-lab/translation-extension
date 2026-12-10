import { useState } from "react";

export default function ResultCard({ result, loading, speaking, onToggleSpeak }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section className="card result-card">
      <div className="result-head">
        <span>Darija</span>
        {result && !loading && (
          <div>
            <button className="btn ghost small" onClick={onToggleSpeak}>
              {speaking ? "⏹ Stop" : "🔊 Speak"}
            </button>
            <button className="btn ghost small" onClick={copy}>
              {copied ? "Copied ✓" : "Copy"}
            </button>
          </div>
        )}
      </div>
      {loading ? (
        <div className="skeleton" />
      ) : (
        <div className="result" dir="rtl" lang="ar">
          {result}
        </div>
      )}
    </section>
  );
}