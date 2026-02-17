const labels = {
  pm25: "PM2.5",
  pm10: "PM10",
  no2: "NO₂",
  so2: "SO₂",
  co: "CO",
  nh3: "NH₃",
  voc: "VOC",
};

const units = {
  pm25: "µg/m³",
  pm10: "µg/m³",
  no2: "µg/m³",
  so2: "µg/m³",
  co: "mg/m³",
  nh3: "µg/m³",
  voc: "ppm",
};

const MetricCard = ({ type, value }) => {
  return (
    <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-4 shadow-[var(--shadow-soft)]">
      <div className="text-xs text-[var(--color-muted)] uppercase tracking-wide">
        {labels[type]}
      </div>

      <div className="mt-2 flex items-end gap-2">
        <div className="text-2xl font-semibold text-[var(--color-primary)]">
          {value ?? "--"}
        </div>
        <div className="text-xs text-[var(--color-muted)] mb-1">
          {units[type]}
        </div>
      </div>
    </div>
  );
};

export default MetricCard;
