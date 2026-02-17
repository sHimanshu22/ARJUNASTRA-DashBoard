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

const TelemetryItem = ({ type, value }) => {
  return (
    <div className="flex items-center gap-3 px-4 py-2 border-r border-[var(--color-border)] last:border-none">
      <div className="text-xs text-[var(--color-muted)] uppercase tracking-wide">
        {labels[type]}
      </div>

      <div className="text-base font-semibold text-[var(--color-primary)]">
        {value ?? "--"}
      </div>

      <div className="text-xs text-[var(--color-muted)]">
        {units[type]}
      </div>
    </div>
  );
};

export default TelemetryItem;
