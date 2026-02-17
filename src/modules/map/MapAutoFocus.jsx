import { useEffect, useRef } from "react";
import { useMap } from "react-leaflet";
import { useAQI } from "../aqi/aqiContext";
import { getCityAQI } from "../aqi/cityAqi";

const MapAutoFocus = () => {
  const map = useMap();
  const { records } = useAQI();
  const lastFocused = useRef(null);

  useEffect(() => {
    if (!records.length) return;

    const worst = getCityAQI(records);
    if (!worst) return;

    // avoid constant jumping
    if (lastFocused.current === worst.location) return;

    lastFocused.current = worst.location;

    map.flyTo([worst.lat, worst.lng], 13, {
      duration: 1.5,
    });
  }, [records, map]);

  return null;
};

export default MapAutoFocus;
