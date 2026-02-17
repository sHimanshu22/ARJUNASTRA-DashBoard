import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import Card from "../../ui/elements/Card";
import Section from "../../ui/layout/Section";
import { useAQI } from "../aqi/aqiContext";
import { buildTrendData } from "./trendProcessor";

const TrendsChart = () => {
  const { records } = useAQI();
  const data = buildTrendData(records);

  if (!data.length) return null;

  return (
    <Section title="AQI Trend">
      <Card className="p-0">
        <div className="h-[320px] p-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
              <XAxis dataKey="time" fontSize={12} />
              <YAxis domain={[0, 500]} fontSize={12} />
              <Tooltip />

              <Line
                type="monotone"
                dataKey="aqi"
                stroke="var(--color-accent)"
                strokeWidth={2.5}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </Section>
  );
};

export default TrendsChart;
