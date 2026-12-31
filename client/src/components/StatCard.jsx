function StatCard({ label, value, icon, tone = "blue" }) {
  return (
    <div className="stat-card">
      <div>
        <div className="stat-label">{label}</div>
        <div className="stat-value">{value}</div>
      </div>
      <div className={`stat-icon tone-${tone}`}>{icon}</div>
    </div>
  );
}

export default StatCard;
