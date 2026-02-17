import { useEffect } from "react";
import { simulateNextFrame } from "../../services/liveSimulation";
import { useAQI } from "../../modules/aqi/aqiContext";

const useLiveAQI = () => {
  const { records, loadRecords, systemState } = useAQI();

  useEffect(() => {
    if (systemState !== "active") return;
    if (!records.length) return;

    const id = setInterval(() => {
      const next = simulateNextFrame(records);
      loadRecords(next);
    }, 5000);

    return () => clearInterval(id);
  }, [records, systemState]);
};

export default useLiveAQI;
