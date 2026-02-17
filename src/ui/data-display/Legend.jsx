const levels = [
  { label: "Good", range: "0–50", color: "var(--color-safe)" },
  { label: "Satisfactory", range: "51–100", color: "var(--color-safe)" },
  { label: "Moderate", range: "101–200", color: "var(--color-warning)" },
  { label: "Poor", range: "201–300", color: "var(--color-warning)" },
  { label: "Very Poor", range: "301–400", color: "var(--color-danger)" },
  { label: "Severe", range: "401–500", color: "var(--color-danger)" },
];

const Legend = () => {
  return (
    <div className="absolute bottom-4 left-4 z-[1000] bg-[var(--color-card)] border border-[var(--color-border)] rounded-lg shadow-[var(--shadow-soft)] p-3 text-xs">

      <div className="font-semibold mb-2 text-[var(--color-muted)] uppercase tracking-wide">
        AQI Scale
      </div>

      <div className="space-y-1">
        {levels.map((l, i) => (
          <div key={i} className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full"
              style={{ background: l.color }}
            />
            <span className="w-16">{l.range}</span>
            <span className="text-[var(--color-muted)]">{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Legend;
