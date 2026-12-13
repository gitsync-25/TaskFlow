const STATUS_CLASS_MAP = {
  Completed: 'badge-status--completed',
  Pending: 'badge-status--pending',
  'In Progress': 'badge-status--in-progress',
};

const PRIORITY_CLASS_MAP = {
  High: 'badge-priority--high',
  Medium: 'badge-priority--medium',
  Low: 'badge-priority--low',
};

export function StatusBadge({ status }) {
  const variantClass = STATUS_CLASS_MAP[status] || 'badge-status--pending';
  return (
    <span className={`badge ${variantClass}`}>
      <span className="badge-dot" />
      {status}
    </span>
  );
}

export function PriorityBadge({ priority }) {
  const variantClass = PRIORITY_CLASS_MAP[priority] || 'badge-priority--medium';
  return <span className={`badge ${variantClass}`}>{priority}</span>;
}
