import Card from "../../../ui/elements/Card";
import { useAQI } from "../../aqi/aqiContext";
import { getCityAQI } from "../../aqi/cityAqi";
import AQIBadge from "../../../ui/data-display/AQIBadge";
import { getHealthAdvisory } from "../../aqi/advisoryResolver";
import { getEnvironmentData } from "../../aqi/environmentResolver";
import { getAQITheme } from "../../aqi/aqiTheme";
import { getAQITrend } from "../../aqi/trendResolver";

const AQIOverviewPanel = () => {
  const { records, lastUpdated } = useAQI();
  const worstLocation = getCityAQI(records);
  const env = getEnvironmentData(worstLocation?.aqi);
  if (!worstLocation) return null;
  const advisory = getHealthAdvisory(worstLocation.category?.label);
  const theme = getAQITheme(worstLocation?.category);
  const { previousRecords } = useAQI();

  const prevWorst = previousRecords.find(
    (r) => r.location === worstLocation.location,
  );

  const trend = getAQITrend(worstLocation.aqi, prevWorst?.aqi);

  return (
    <Card
      className={`h-full flex flex-col justify-between ${theme.bg} ${theme.border}`}
    >
      <div>
        <div className="text-xs uppercase tracking-wide text-[var(--color-muted)] mb-3">
          Current Air Quality Index
        </div>

        <div className={theme.text}>
          <AQIBadge
            aqi={worstLocation?.aqi}
            category={worstLocation?.category}
          />
          <div className="mt-2 text-sm">
            {trend === "rising" && (
              <span className="text-[var(--color-danger)]">▲ Rising</span>
            )}
            {trend === "falling" && (
              <span className="text-[var(--color-safe)]">▼ Improving</span>
            )}
            {trend === "stable" && (
              <span className="text-[var(--color-muted)]">● Stable</span>
            )}
          </div>
        </div>

        <div className="mt-6 border border-[var(--color-border)] rounded-lg p-4">
          <div className="text-xs text-[var(--color-muted)] uppercase">
            Dominant Pollutant
          </div>
          <div className="text-xl font-semibold mt-1 text-[var(--color-primary)]">
            {worstLocation.dominant?.toUpperCase()}
          </div>
        </div>

        <div
          className={`mt-6 rounded-lg border p-4 ${theme.bg} ${theme.border}`}
        >
          <div className="text-sm text-[var(--color-primary)] leading-relaxed">
            {advisory}
          </div>
        </div>

        <div className="mt-6">
          <div className="text-xs text-[var(--color-muted)]">
            Dominant Location
          </div>
          <div className="font-medium text-[var(--color-primary)]">
            {worstLocation.location}
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="border border-[var(--color-border)] rounded-lg p-3">
          <div className="text-xs text-[var(--color-muted)] uppercase">
            Temp
          </div>
          <div className="text-lg font-semibold text-[var(--color-primary)]">
            {env.temp}°C
          </div>
        </div>

        <div className="border border-[var(--color-border)] rounded-lg p-3">
          <div className="text-xs text-[var(--color-muted)] uppercase">
            Humidity
          </div>
          <div className="text-lg font-semibold text-[var(--color-primary)]">
            {env.humidity}%
          </div>
        </div>
      </div>

      <div className="text-xs text-[var(--color-muted)]">
        Updated {lastUpdated?.toLocaleTimeString()}
      </div>
    </Card>
  );
};

export default AQIOverviewPanel;
