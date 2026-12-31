function StatusBadge({ status }) {
  const statusClass = status ? status.toLowerCase() : "applied";

  return (
    <span className={`status-badge status-${statusClass}`}>
      <span className="status-dot" />
      {status}
    </span>
  );
}

export default StatusBadge;
