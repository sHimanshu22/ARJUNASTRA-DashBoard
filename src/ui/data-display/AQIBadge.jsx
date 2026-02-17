const colorMap = {
  safe: "text-[var(--color-safe)]",
  warning: "text-[var(--color-warning)]",
  danger: "text-[var(--color-danger)]",
};

const AQIBadge = ({ aqi, category }) => {
  if (!aqi) return null;

  return (
    <div className="flex items-center gap-6">
      <div className={`text-6xl font-bold tracking-tight ${colorMap[category.color]}`}>
        {aqi}
      </div>

      <div>
        <div className={`text-lg font-semibold ${colorMap[category.color]}`}>
          {category.label}
        </div>
        <div className="text-sm text-[var(--color-muted)]">
          Air Quality Index
        </div>
      </div>
    </div>
  );
};

export default AQIBadge;
