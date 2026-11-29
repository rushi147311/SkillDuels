export default function Brand({ compact = false }) {
  return (
    <span className={`brand ${compact ? 'brand-compact' : ''}`} aria-label="SkillDuels">
      <svg className="brand-bolt" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13.5 1.8 5.7 13.1h5.1l-.6 9.1 8.1-12.1h-5.4l.6-8.3Z" />
      </svg>
      <span className="brand-name">Skill<span>Duels</span></span>
    </span>
  );
}
