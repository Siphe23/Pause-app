// Shown when a list has nothing in it yet.
// "phase" tells you honestly when that feature gets built.
export default function EmptyState({ icon: Icon, title, text, phase, children }) {
  return (
    <div className="empty-state">
      {Icon && (
        <div className="tile-icon"><Icon size={26} aria-hidden="true" /></div>
      )}
      <h3>{title}</h3>
      {text && <p className="small">{text}</p>}
      {phase && <span className="chip">Arrives in Phase {phase}</span>}
      {children}
    </div>
  );
}
