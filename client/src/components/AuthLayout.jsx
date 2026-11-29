import Brand from './Brand';

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="duel-app auth-page">
      <header className="topbar">
        <Brand />
      </header>

      <main className="lobby-shell">
        <div className="lobby-copy">
          <span className="eyebrow">Real-Time Quiz Battle</span>
          <h1>
            Challenge.<br />
            <strong>Compete.</strong> Win.
          </h1>
          <p>
            Create a private room or join your opponent and prove your skills in a quiz match.
          </p>
        </div>

        <div className="duel-panel">
          <div className="panel-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M13.5 1.8 5.7 13.1h5.1l-.6 9.1 8.1-12.1h-5.4l.6-8.3Z" />
            </svg>
          </div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
          {children}
        </div>
      </main>
    </div>
  );
}
