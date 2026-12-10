export default function InputCard({ text, onChange, onTranslate, onUseSelection, loading }) {
  const onKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") onTranslate();
  };

  return (
    <section className="card">
      <textarea
        rows={6}
        value={text}
        placeholder="Select text on the page or type here..."
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
      />
      <div className="actions">
        <button className="btn secondary" onClick={onUseSelection}>
          Use page selection
        </button>
        <button
          className="btn primary"
          onClick={onTranslate}
          disabled={loading || !text.trim()}
        >
          {loading ? <span className="spinner" /> : "Translate"}
        </button>
      </div>
      <p className="hint">Tip: Ctrl/Cmd + Enter to translate</p>
    </section>
  );
}