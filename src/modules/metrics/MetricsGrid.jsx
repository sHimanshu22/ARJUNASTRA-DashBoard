import { useAQI } from "../aqi/aqiContext";
import { calculateAverages } from "./metricsCalculator";
import MetricCard from "../../ui/data-display/MetricCard";
import Section from "../../ui/layout/Section";

const MetricsGrid = () => {
  const { records } = useAQI();
  const avg = calculateAverages(records);

  const keys = ["pm25", "pm10", "no2", "so2", "co", "nh3", "voc"];

  return (
    <Section title="Pollutant Concentration">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-4">
        {keys.map((k) => (
          <MetricCard key={k} type={k} value={avg[k]} />
        ))}
      </div>
    </Section>
  );
};

export default MetricsGrid;
