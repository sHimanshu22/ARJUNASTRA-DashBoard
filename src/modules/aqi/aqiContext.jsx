import { createContext, useContext, useEffect, useState } from "react";
import { getCityAQI } from "./cityAqi";
import { createEvent } from "./eventStore";

const AQIContext = createContext();

export const AQIProvider = ({ children }) => {
  const [records, setRecords] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [systemState, setSystemState] = useState("idle"); // idle | active
  const [previousRecords, setPreviousRecords] = useState([]);

  const [events, setEvents] = useState([]);
  useEffect(() => {
    const interval = setInterval(() => {
      setEvents((prev) =>
        prev.filter(
          (e) => Date.now() - new Date(e.time).getTime() < 3 * 60 * 1000,
        ),
      );
    }, 10000); // check every 10s

    return () => clearInterval(interval);
  }, []);

  const loadRecords = (data) => {
    setPreviousRecords(records);
    setRecords(data);
    setLastUpdated(new Date());
    setSystemState("active");

    const worst = getCityAQI(data);
    if (!worst) return;

    if (worst.aqi >= 400) {
      setEvents((prev) => [
        ...prev,
        createEvent("CRITICAL", worst.location, worst.aqi),
      ]);
    } else if (worst.aqi >= 300) {
      setEvents((prev) => [
        ...prev,
        createEvent("WARNING", worst.location, worst.aqi),
      ]);
    }
  };

  const resetSystem = () => {
    setRecords([]);
    setLastUpdated(null);
    setEvents([]);
    setSystemState("idle");
  };

  return (
    <AQIContext.Provider
      value={{
        records,
        previousRecords,
        lastUpdated,
        systemState,
        loadRecords,
        resetSystem,
        events,
      }}
    >
      {children}
    </AQIContext.Provider>
  );
};

export const useAQI = () => useContext(AQIContext);
