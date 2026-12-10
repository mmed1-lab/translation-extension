export default function Header({ subtitle, onLogout }) {
  return (
    <header className="header">
      <span className="logo">ض</span>
      <div className="grow">
        <h1>Darija Translator</h1>
        <p className="subtitle">{subtitle}</p>
      </div>
      {onLogout && (
        <button className="btn ghost small" onClick={onLogout}>
          Logout
        </button>
      )}
    </header>
  );
}