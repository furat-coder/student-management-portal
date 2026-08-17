function StatCard({ title, value, icon, description }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <div className="stat-icon">{icon}</div>
      </div>

      <h3>{value}</h3>

      <p className="stat-title">{title}</p>

      <span className="stat-description">{description}</span>
    </div>
  );
}

export default StatCard;