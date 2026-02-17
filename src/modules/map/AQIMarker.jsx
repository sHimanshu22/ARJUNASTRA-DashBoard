import { CircleMarker, Tooltip } from "react-leaflet";
import { getAQIColor, getRadius } from "./mapHelpers";
import { useEffect, useState } from "react";

const AQIMarker = ({ record }) => {
  const color = getAQIColor(record.category);
  const baseRadius = getRadius(record.aqi);
  const critical = record.aqi >= 300;

  const [pulse, setPulse] = useState(baseRadius);

  // animate radius
  useEffect(() => {
    if (!critical) return;

    let growing = true;

    const id = setInterval(() => {
      setPulse((r) => {
        if (growing) {
          if (r > baseRadius * 2) growing = false;
          return r + 1.5;
        } else {
          if (r < baseRadius) growing = true;
          return r - 1.5;
        }
      });
    }, 80);

    return () => clearInterval(id);
  }, [critical, baseRadius]);

  return (
    <>
      {/* main marker */}
      <CircleMarker
        center={[record.lat, record.lng]}
        radius={baseRadius}
        pathOptions={{
          color,
          fillColor: color,
          fillOpacity: 0.45,
          weight: 2,
        }}
      >
        <Tooltip direction="top" offset={[0, -10]} opacity={1}>
          <div className="text-sm">
            <div className="font-semibold">{record.location}</div>
            <div>AQI: {record.aqi}</div>
            <div>{record.category.label}</div>
            <div className="text-xs text-gray-500 mt-1">
              PM2.5: {record.pm25} | PM10: {record.pm10}
            </div>
          </div>
        </Tooltip>
      </CircleMarker>

      {/* animated danger ring */}
      {critical && (
        <CircleMarker
          center={[record.lat, record.lng]}
          radius={pulse}
          pathOptions={{
            color: "#E63946",
            fillColor: "#E63946",
            fillOpacity: 0.15,
            weight: 1,
          }}
        />
      )}
    </>
  );
};

export default AQIMarker;
