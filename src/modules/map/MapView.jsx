import { MapContainer, TileLayer } from "react-leaflet";
import { useAQI } from "../aqi/aqiContext";
import AQIMarker from "./AQIMarker";
import Card from "../../ui/elements/Card";
import Legend from "../../ui/data-display/Legend";
import { useState } from "react";
import MapControls from "./MapControls";
import MapAutoFocus from "./MapAutoFocus";

const MapView = () => {
  const { records } = useAQI();
  const [mode, setMode] = useState("map");

  if (!records.length) return null;

  const center = [records[0].lat, records[0].lng];

  return (
    <Card className="p-0 overflow-hidden relative">
      <div className="h-[471px] w-full relative">
        {/* Control buttons */}
        <MapControls mode={mode} setMode={setMode} />

        <MapContainer
          center={center}
          zoom={12}
          scrollWheelZoom
          className="h-full w-full"
        >
          {mode === "map" ? (
            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
          ) : (
            <TileLayer
              attribution="&copy; Esri"
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            />
          )}

          {records.map((r, i) => (
            <AQIMarker key={i} record={r} />
          ))}
          <MapAutoFocus />
        </MapContainer>

        <Legend />
      </div>
    </Card>
  );
};

export default MapView;
