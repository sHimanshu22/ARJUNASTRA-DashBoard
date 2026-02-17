const statusColor = {
  live: "bg-[var(--color-safe)]",
  delayed: "bg-[var(--color-warning)]",
  offline: "bg-[var(--color-danger)]",
};

const StatusDot = ({ status = "live", label }) => {
  return (
    <div className="flex items-center gap-2 text-white/80">
      <span className={`w-2.5 h-2.5 rounded-full ${statusColor[status]} animate-pulse`} />
      <span className="text-sm">{label}</span>
    </div>
  );
};

export default StatusDot;
