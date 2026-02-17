import { useState } from "react";
import { useAQI } from "../aqi/aqiContext";
import Section from "../../ui/layout/Section";
import Card from "../../ui/elements/Card";
import { formatNumber, formatTime } from "../../core/utils/formatters";

const RawDataTable = () => {
  const { records } = useAQI();
  const [open, setOpen] = useState(false);

  if (!records.length) return null;

  return (
    <Section
      title="Inspection Data"
      right={
        <button
          onClick={() => setOpen(!open)}
          className="text-xs text-[var(--color-accent)] font-medium"
        >
          {open ? "Hide" : "Show"}
        </button>
      }
    >
      {open && (
        <Card className="p-0 overflow-hidden">
          <div className="max-h-[360px] overflow-auto">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-[var(--color-card)] border-b border-[var(--color-border)] text-[var(--color-muted)] text-xs uppercase">
                <tr>
                  <th className="p-3 text-left">Location</th>
                  <th className="p-3">AQI</th>
                  <th className="p-3">PM2.5</th>
                  <th className="p-3">PM10</th>
                  <th className="p-3">NO₂</th>
                  <th className="p-3">SO₂</th>
                  <th className="p-3">CO</th>
                  <th className="p-3">NH₃</th>
                  <th className="p-3">VOC</th>
                  <th className="p-3">Timestamp</th>
                </tr>
              </thead>

              <tbody>
                {records.map((r, i) => (
                  <tr
                    key={i}
                    className="border-b border-[var(--color-border)] hover:bg-gray-50"
                  >
                    <td className="p-3 font-medium">{r.location}</td>
                    <td className="p-3">{r.aqi}</td>
                    <td className="p-3">{formatNumber(r.pm25)}</td>
                    <td className="p-3">{formatNumber(r.pm10)}</td>
                    <td className="p-3">{formatNumber(r.no2)}</td>
                    <td className="p-3">{formatNumber(r.so2)}</td>
                    <td className="p-3">{formatNumber(r.co)}</td>
                    <td className="p-3">{formatNumber(r.nh3)}</td>
                    <td className="p-3">{formatNumber(r.voc)}</td>
                    <td className="p-3 text-xs text-[var(--color-muted)]">
                      {formatTime(r.timestamp)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </Section>
  );
};

export default RawDataTable;
