import Card from "../../../ui/elements/Card";
import { useAQI } from "../../aqi/aqiContext";
import { exportEventsCSV } from "../../aqi/exportEvents";

const EventLogPanel = () => {
  const { events } = useAQI();

  // latest 5 events only
  const latest = [...events].reverse().slice(0, 5);

  return (
    <Card className="px-4 py-3">
      <div className="flex items-center justify-between mb-3">
        <div className="text-xs uppercase text-[var(--color-muted)]">
          Incident Log
        </div>

        <button
          onClick={() => exportEventsCSV(events)}
          className="text-xs text-[var(--color-accent)] font-medium hover:underline"
        >
          Export CSV
        </button>
      </div>

      {latest.length === 0 ? (
        <div className="text-sm text-[var(--color-muted)]">
          No incidents detected
        </div>
      ) : (
        <div className="flex items-center gap-1 overflow-x-auto p-1">
          {latest.map((e) => (
            <div
              key={e.id}
              className="relative flex items-center gap-3 min-w-max pl-4 pr-3 py-2 rounded-md border border-[var(--color-border)] bg-[var(--color-card)]"
            >
              {/* severity stripe */}
              <span
                className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-md ${
                  e.type === "CRITICAL"
                    ? "bg-[var(--color-danger)]"
                    : "bg-[var(--color-warning)]"
                }`}
              />

              <span className="text-xs text-[var(--color-muted)]">•</span>

              {/* Location */}
              <span className="text-sm font-medium text-[var(--color-primary)]">
                {e.location}
              </span>

              <span className="text-xs text-[var(--color-muted)]">•</span>

              {/* AQI */}
              <span className="text-sm">
                AQI <span className="font-semibold">{e.aqi}</span>
              </span>

              <span className="text-xs text-[var(--color-muted)]">•</span>

              {/* Time */}
              <span className="text-xs text-[var(--color-muted)]">
                {new Date(e.time).toLocaleTimeString()}
              </span>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

export default EventLogPanel;
