export function StatCard({ label, value, helper, tone = 'indigo', icon }) {
  return (
    <article className="stat-card">
      <div className="stat-card-top">
        <span className="stat-label">{label}</span>
        <div className={`stat-icon stat-icon--${tone}`}>{icon}</div>
      </div>
      <div>
        <div className="stat-value">{value}</div>
        {helper && <p className="stat-helper">{helper}</p>}
      </div>
    </article>
  );
}
